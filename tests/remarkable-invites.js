// Permanent regression contract for private, idempotent registration invitations.
// Synthetic only: no network, Google calls, real responses or outgoing invitations.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const sourcePath = process.env.REMARKABLE_INVITES_TEST_SOURCE
  || path.join(root, 'tools/remarkable-draft/registration-automation.js');
const source = fs.readFileSync(sourcePath, 'utf8');
const formId = '1XPMXhWsRcY4W7HoSL897nn5DRYTSYLou_H-FaTeqHEU';
const eventId = '0gi2ma54v1qrkfvlkn18htnps5';
const initialNow = Date.parse('2026-11-22T20:00:00Z');
const clone = value => JSON.parse(JSON.stringify(value));
function fixture() {
  const state = { now: initialNow, locked: false, properties: new Map(), calls: [], triggers: [],
    responses: [], confirmation: '', calendarFailure: false, wrongForm: false, published: true,
    accepting: true, responseReads: 0, version: 1, concurrentEdit: false, statusLogs: [],
    event: { id: eventId, etag: '"1"', status: 'confirmed', summary: 'reMarkable v praxi — Master the Flow',
      start: { dateTime: '2026-12-13T09:00:00+01:00' }, end: { dateTime: '2026-12-13T10:30:00+01:00' },
      organizer: { email: 'organizer@example.test', self: true }, attendees: [],
      hangoutLink: 'https://meet.google.com/abc-defg-hij' } };
  class Clock extends Date { static now() { return state.now; } }
  const trigger = (name, type, id) => ({ getHandlerFunction: () => name,
    getEventType: () => type, getTriggerSourceId: () => id });
  const form = { getId: () => state.wrongForm ? 'another-form' : formId,
    isPublished: () => state.published, isAcceptingResponses: () => state.accepting,
    getConfirmationMessage: () => state.confirmation,
    setConfirmationMessage: text => { state.confirmation = text; },
    getResponses: since => { state.responseReads++; assert.ok(since instanceof Date);
      return state.responses.filter(response => response.getTimestamp().getTime() >= since.getTime()); } };
  const context = vm.createContext({ Date: Clock, console: { log: text => state.statusLogs.push(text) },
    FormApp: { getActiveForm: () => form },
    Calendar: { Events: {
      get(calendar, id) { assert.equal(calendar, 'primary'); assert.equal(id, eventId);
        state.calls.push(['get']); return clone(state.event); },
      patch(patch, calendar, id, options, headers) {
        assert.equal(state.locked, true, 'All writes must be inside the shared lock');
        assert.equal(calendar, 'primary'); assert.equal(id, eventId);
        state.calls.push(['patch', clone(patch), clone(options)]);
        if (state.calendarFailure) throw new Error('provider failure containing synthetic@example.test');
        if (state.concurrentEdit) {
          state.event.attendees.push({ email: 'manual@example.test', responseStatus: 'accepted' });
          state.event.etag = '"' + (++state.version) + '"'; state.concurrentEdit = false;
        }
        if (!headers || headers['If-Match'] !== state.event.etag) throw new Error('Precondition Failed');
        Object.assign(state.event, clone(patch)); state.event.etag = '"' + (++state.version) + '"';
        return clone(state.event);
      } } },
    PropertiesService: { getScriptProperties: () => ({
      getProperty: key => state.properties.get(key) || null,
      setProperty: (key, value) => state.properties.set(key, value) }) },
    LockService: { getScriptLock: () => ({
      waitLock() { assert.equal(state.locked, false, 'No nested/concurrent lock'); state.locked = true; state.calls.push(['lock']); },
      releaseLock() { assert.equal(state.locked, true); state.locked = false; state.calls.push(['unlock']); } }) },
    Utilities: { DigestAlgorithm: { SHA_256: 'sha256' }, Charset: { UTF_8: 'utf8' },
      computeDigest: (algorithm, text, charset) => Array.from(crypto.createHash(algorithm).update(text, charset).digest()) },
    ScriptApp: { EventType: { ON_FORM_SUBMIT: 'submit', CLOCK: 'clock' },
      getProjectTriggers: () => state.triggers,
      newTrigger(name) {
        const builder = { type: '', id: null,
          forForm(value) { assert.equal(value, form); this.id = value.getId(); return this; },
          onFormSubmit() { this.type = 'submit'; return this; },
          timeBased() { this.type = 'clock'; return this; },
          everyHours(hours) { assert.equal(hours, 6); return this; },
          create() { const result = trigger(name, this.type, this.id); state.triggers.push(result); return result; } };
        return builder;
      } },
  });
  vm.runInContext(source, context);
  const run = command => vm.runInContext(command, context);
  const response = (email, timestamp = state.now) => ({
    getTimestamp: () => new Date(timestamp),
    getItemResponses: () => [{ getItem: () => ({ getTitle: () => 'E-mail' }), getResponse: () => email }] });
  const submit = (email, timestamp = state.now, eventSource = form) => {
    context.input = { source: eventSource, response: response(email, timestamp) };
    return run('onRemarkableRegistrationSubmit(input)');
  };
  const install = () => run('installRemarkableRegistrationAutomation()');
  const patches = () => state.calls.filter(call => call[0] === 'patch');
  return { state, run, response, submit, install, patches, trigger };
}
let checks = 0;
function check(label, operation) { operation(); checks++; console.log('PASS remarkable invitations: ' + label); }

check('installation creates two scoped triggers, protects guests, and never reads old registrations', () => {
  const f = fixture(); f.state.responses.push(f.response('old@example.test', initialNow - 1));
  const result = f.install(); assert.equal(result.managedTriggerCount, 2);
  assert.equal(result.guestPrivacyProtected, true); assert.equal(result.confirmationMatches, true);
  assert.equal(f.state.responseReads, 0); assert.equal(f.state.event.attendees.length, 0);
  assert.equal(f.patches()[0][2].sendUpdates, 'none'); assert.equal(f.state.locked, false);
});
check('repeat installation preserves activation, unrelated triggers, and does not duplicate triggers', () => {
  const f = fixture(); const other = f.trigger('unrelatedHandler', 'clock', null);
  f.state.triggers.push(other); const first = f.install().activatedAt;
  f.state.now++; assert.equal(f.install().activatedAt, first);
  assert.equal(f.state.triggers.length, 3); assert.ok(f.state.triggers.includes(other));
  assert.equal(f.state.responseReads, 0);
});
check('new guest receives an explicit Calendar notification request under privacy protection', () => {
  const f = fixture(); f.install(); assert.equal(f.submit(' New.Guest@Example.Test '), true);
  const [_, patch, options] = f.patches().at(-1);
  assert.equal(options.sendUpdates, 'all'); assert.equal(patch.attendees[0].email, 'new.guest@example.test');
  for (const key of ['guestsCanSeeOtherGuests', 'guestsCanInviteOthers', 'guestsCanModify', 'anyoneCanAddSelf']) assert.equal(patch[key], false);
});
check('repeated email and organizer never create a second invitation update', () => {
  const f = fixture(); f.install(); f.submit('guest@example.test'); const count = f.patches().length;
  assert.equal(f.submit('GUEST@example.test'), false); assert.equal(f.submit('organizer@example.test'), false);
  assert.equal(f.patches().length, count);
});
check('adding a guest preserves all existing RSVP details', () => {
  const f = fixture(); f.install(); const prior = { email: 'prior@example.test', responseStatus: 'accepted', optional: true, comment: 'synthetic' };
  f.state.event.attendees.push(prior); f.submit('next@example.test');
  assert.deepEqual(f.state.event.attendees[0], prior); assert.equal(f.state.event.attendees.length, 2);
});
check('submit and reconciliation both respect the stored cutover', () => {
  const f = fixture(); f.install(); assert.equal(f.submit('old@example.test', initialNow - 1), false);
  f.state.responses = [f.response('old@example.test', initialNow - 1), f.response('new@example.test')];
  const result = f.run('reconcileRemarkableRegistrations()'); assert.equal(result.invited, 1);
  assert.deepEqual(f.state.event.attendees.map(a => a.email), ['new@example.test']);
});
check('reconciliation recovers a failed submit and repeated reconciliation remains idempotent', () => {
  const f = fixture(); f.install(); f.state.calendarFailure = true;
  assert.throws(() => f.submit('retry@example.test'), /Calendar invitation update failed/);
  assert.equal(f.state.locked, false); f.state.calendarFailure = false;
  f.state.responses = [f.response('retry@example.test')];
  assert.equal(f.run('reconcileRemarkableRegistrations()').invited, 1);
  assert.equal(f.run('reconcileRemarkableRegistrations()').invited, 0);
});
check('incorrect trigger source cannot invite anyone and always releases the lock', () => {
  const f = fixture(); f.install(); const count = f.patches().length;
  assert.throws(() => f.submit('wrong@example.test', initialNow, { getId: () => 'wrong-form' }), /source/);
  assert.equal(f.patches().length, count); assert.equal(f.state.locked, false);
});
check('invalid address does not write to Calendar', () => {
  const f = fixture(); f.install(); const count = f.patches().length;
  assert.throws(() => f.submit('not-an-email'), /valid email/); assert.equal(f.patches().length, count);
});
check('unactivated automation rejects submissions without touching Calendar', () => {
  const f = fixture(); assert.throws(() => f.submit('guest@example.test'), /not activated/);
  assert.equal(f.patches().length, 0);
});
check('privacy drift blocks invitations before any guest mutation', () => {
  const f = fixture(); f.install(); f.state.event.guestsCanSeeOtherGuests = true;
  const count = f.patches().length; assert.throws(() => f.submit('guest@example.test'), /privacy/);
  assert.equal(f.patches().length, count);
});
check('wrong owner, wrong event and truncated guest lists fail closed', () => {
  for (const change of [e => e.organizer.self = false, e => e.id = 'wrong-event', e => e.attendeesOmitted = true]) {
    const f = fixture(); change(f.state.event); assert.throws(f.install, /identity/); assert.equal(f.patches().length, 0);
  }
});
check('incorrect time or missing Meet prevents activation', () => {
  for (const change of [e => e.end.dateTime = '2026-12-13T10:35:00+01:00', e => e.hangoutLink = 'https://example.test/not-meet']) {
    const f = fixture(); change(f.state.event); assert.throws(f.install);
    assert.equal(f.state.triggers.length, 0); assert.equal(f.patches().length, 0);
  }
});
check('different bound form or closed form cannot be activated', () => {
  for (const key of ['wrongForm', 'published', 'accepting']) {
    const f = fixture(); f.state[key] = key === 'wrongForm'; assert.throws(f.install);
    assert.equal(f.patches().length, 0); assert.equal(f.state.triggers.length, 0);
  }
});
check('duplicate or incorrectly attached managed triggers are preserved and rejected', () => {
  for (const items of [
    [fixture().trigger('onRemarkableRegistrationSubmit', 'submit', 'wrong-form')],
    [fixture().trigger('reconcileRemarkableRegistrations', 'clock'), fixture().trigger('reconcileRemarkableRegistrations', 'clock')],
  ]) {
    const f = fixture(); f.state.triggers = items; assert.throws(f.install, /triggers differ/);
    assert.equal(f.state.triggers, items); assert.equal(f.patches().length, 0);
  }
});
check('bad stored activation is never silently replaced', () => {
  const f = fixture(); f.state.properties.set('REMARKABLE_20261213_ACTIVATED_AT', 'not-a-time');
  assert.throws(f.install, /activation is invalid/); assert.equal(f.state.triggers.length, 0);
});
check('after event end neither submit nor reconciliation sends invitations', () => {
  const f = fixture(); f.install(); f.state.now = Date.parse('2026-12-13T09:30:00Z');
  const count = f.patches().length; assert.equal(f.submit('late@example.test'), false);
  assert.equal(f.run('reconcileRemarkableRegistrations()').finished, true); assert.equal(f.patches().length, count);
});
check('provider error content cannot disclose an address in the thrown error', () => {
  const f = fixture(); f.install(); f.state.calendarFailure = true;
  try { f.submit('guest@example.test'); assert.fail('Expected provider failure'); }
  catch (error) { assert.doesNotMatch(error.message, /@|synthetic/); }
});
check('manually removed guests remain removed on reconciliation and repeat signup', () => {
  const f = fixture(); f.install(); f.submit('removed@example.test'); f.state.event.attendees = [];
  f.state.responses = [f.response('removed@example.test')];
  assert.equal(f.run('reconcileRemarkableRegistrations()').invited, 0);
  assert.equal(f.submit('REMOVED@example.test'), false); assert.equal(f.state.event.attendees.length, 0);
  const ledgerKeys = [...f.state.properties.keys()].filter(key => key.includes('PROCESSED_'));
  assert.equal(ledgerKeys.length, 1); assert.match(ledgerKeys[0], /PROCESSED_[a-f0-9]{64}$/);
});
check('closing registration does not prevent valid submitted responses or failed-invite recovery', () => {
  const f = fixture(); f.install(); f.state.accepting = false; f.state.published = false;
  assert.equal(f.submit('late-trigger@example.test'), true);
  f.state.responses = [f.response('retry-after-close@example.test')];
  assert.equal(f.run('reconcileRemarkableRegistrations()').invited, 1);
  assert.equal(f.run('verifyRemarkableRegistrationAutomation()').formOpen, false);
});
check('conditional Calendar patch preserves concurrent manual edits and safely retries', () => {
  const f = fixture(); f.install(); f.state.concurrentEdit = true;
  assert.throws(() => f.submit('registrant@example.test'), /invitation update failed/);
  assert.deepEqual(f.state.event.attendees.map(a => a.email), ['manual@example.test']);
  f.state.responses = [f.response('registrant@example.test')];
  assert.equal(f.run('reconcileRemarkableRegistrations()').invited, 1);
  assert.deepEqual(f.state.event.attendees.map(a => a.email), ['manual@example.test', 'registrant@example.test']);
});
check('runtime uses only Calendar notifications and least privilege manifest', () => {
  assert.doesNotMatch(source, /\b(?:GmailApp|MailApp|UrlFetchApp|SpreadsheetApp)\b|Logger\.|console\.(?!log\b)|deleteTrigger|deleteResponse/);
  assert.equal((source.match(/console\.log/g) || []).length, 1);
  assert.ok(source.includes('console.log(JSON.stringify(verifyRemarkableRegistrationAutomation()));'));
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'tools/remarkable-draft/appsscript.json')));
  assert.deepEqual(manifest.oauthScopes, ['https://www.googleapis.com/auth/forms.currentonly',
    'https://www.googleapis.com/auth/calendar.events.owned', 'https://www.googleapis.com/auth/script.scriptapp']);
  assert.equal(manifest.dependencies.enabledAdvancedServices[0].serviceId, 'calendar');
});
check('explicit operator report logs only status booleans, counts and activation time', () => {
  const f = fixture(); f.install(); f.run('reportRemarkableRegistrationStatus()');
  assert.equal(f.state.statusLogs.length, 1); assert.doesNotMatch(f.state.statusLogs[0], /@|meet\.google|email|attendees|token/i);
  const report = JSON.parse(f.state.statusLogs[0]); assert.equal(report.guestPrivacyProtected, true);
  assert.equal(report.submitTriggers, 1); assert.equal(report.reconciliationTriggers, 1);
});
console.log(`PASS remarkable invitation automation: ${checks} synthetic contracts`);
