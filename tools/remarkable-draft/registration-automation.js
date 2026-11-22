/** @OnlyCurrentDoc */
// Bound to this event's live Form. No mail service, webhook or response export.
// Calendar's own invitation notifications are explicitly requested with sendUpdates.
const REMARKABLE_INVITES = Object.freeze({
  formId: '1XPMXhWsRcY4W7HoSL897nn5DRYTSYLou_H-FaTeqHEU',
  calendarId: 'primary',
  // This is the observed Calendar API event ID, not an Apps Script iCalUID.
  eventId: '0gi2ma54v1qrkfvlkn18htnps5',
  title: 'reMarkable v praxi — Master the Flow',
  startMs: Date.parse('2026-12-13T08:00:00Z'),
  endMs: Date.parse('2026-12-13T09:30:00Z'),
  activationKey: 'REMARKABLE_20261213_ACTIVATED_AT',
  enabledKey: 'REMARKABLE_20261213_ENABLED',
  confirmation: 'Díky za registraci. Na zadaný e-mail vám přijde pozvánka do kalendáře s odkazem na Google Meet. Pokud nabízíte ukázku, domluvíme se s vámi na podrobnostech.',
});

function remarkableForm_(requireOpen) {
  const form = FormApp.getActiveForm();
  if (!form || form.getId() !== REMARKABLE_INVITES.formId) {
    throw new Error('Unexpected bound registration form.');
  }
  if (requireOpen && (!form.isPublished() || !form.isAcceptingResponses())) {
    throw new Error('Registration form is not open.');
  }
  return form;
}

function remarkableEmail_(value) {
  const email = String(value || '').trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : '';
}

function remarkableResponseEmail_(response) {
  for (const answer of response.getItemResponses()) {
    if (['E-mail', 'E‑mail'].includes(answer.getItem().getTitle())) {
      const email = remarkableEmail_(answer.getResponse());
      if (email) return email;
      break;
    }
  }
  throw new Error('Registration has no valid email address.');
}

function remarkableEvent_() {
  const event = Calendar.Events.get(REMARKABLE_INVITES.calendarId, REMARKABLE_INVITES.eventId);
  if (!event || event.id !== REMARKABLE_INVITES.eventId || event.status !== 'confirmed'
      || event.summary !== REMARKABLE_INVITES.title || !event.organizer || !event.organizer.self
      || Date.parse(event.start && event.start.dateTime) !== REMARKABLE_INVITES.startMs
      || Date.parse(event.end && event.end.dateTime) !== REMARKABLE_INVITES.endMs
      || event.recurrence || event.recurringEventId || event.attendeesOmitted || !event.etag) {
    throw new Error('Calendar event identity, ownership or time differs.');
  }
  const video = event.hangoutLink || ((event.conferenceData || {}).entryPoints || [])
    .filter(point => point.entryPointType === 'video').map(point => point.uri)[0];
  if (!/^https:\/\/meet\.google\.com\/[a-z]{3}-[a-z]{4}-[a-z]{3}$/.test(video || '')) {
    throw new Error('Calendar event has no ready Google Meet link.');
  }
  return event;
}

function remarkablePrivacy_() {
  return { guestsCanSeeOtherGuests: false, guestsCanInviteOthers: false,
    guestsCanModify: false, anyoneCanAddSelf: false };
}

function remarkablePrivacyIsSafe_(event) {
  return event.guestsCanSeeOtherGuests === false && event.guestsCanInviteOthers === false
    && event.guestsCanModify !== true && event.anyoneCanAddSelf !== true;
}

function remarkableActivation_() {
  const properties = PropertiesService.getScriptProperties();
  const activation = Number(properties.getProperty(REMARKABLE_INVITES.activationKey));
  if (properties.getProperty(REMARKABLE_INVITES.enabledKey) !== 'true'
      || !Number.isSafeInteger(activation) || activation <= 0 || activation > Date.now()) {
    throw new Error('Registration automation is not activated.');
  }
  return activation;
}

function remarkableWithLock_(operation) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try { return operation(); } finally { lock.releaseLock(); }
}

function remarkableProcessedKey_(email) {
  const hash = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, email, Utilities.Charset.UTF_8)
    .map(byte => ('0' + ((byte + 256) % 256).toString(16)).slice(-2)).join('');
  return 'REMARKABLE_20261213_PROCESSED_' + hash;
}

// Caller must own the common ScriptLock, including reconciliation.
function remarkableInviteResponse_(response, activation) {
  const timestamp = response && response.getTimestamp().getTime();
  if (!Number.isFinite(timestamp)) throw new Error('Registration timestamp is missing.');
  if (timestamp < activation || timestamp >= REMARKABLE_INVITES.endMs
      || Date.now() >= REMARKABLE_INVITES.endMs) return false;
  const email = remarkableResponseEmail_(response);
  const properties = PropertiesService.getScriptProperties();
  const processedKey = remarkableProcessedKey_(email);
  // A manually removed guest must not be re-added by scheduled reconciliation.
  // Persist only the digest of the address, never the address itself.
  if (properties.getProperty(processedKey) === 'true') return false;
  const event = remarkableEvent_();
  if (!remarkablePrivacyIsSafe_(event)) throw new Error('Calendar guest privacy is not protected.');
  const attendees = event.attendees || [];
  if (remarkableEmail_(event.organizer.email) === email
      || attendees.some(guest => remarkableEmail_(guest.email) === email)) {
    properties.setProperty(processedKey, 'true');
    return false;
  }
  // Patch arrays replace arrays: preserve existing guests and their RSVP details.
  // Shared ScriptLock prevents concurrent submits/reconciliation from losing guests.
  try {
    Calendar.Events.patch(Object.assign(remarkablePrivacy_(), {
      attendees: attendees.concat([{ email: email }]),
    }), REMARKABLE_INVITES.calendarId, REMARKABLE_INVITES.eventId,
    { sendUpdates: 'all' }, { 'If-Match': event.etag });
  } catch (_) {
    // Do not log the attendee address or the provider's response payload.
    throw new Error('Calendar invitation update failed; reconciliation can retry.');
  }
  const readback = remarkableEvent_();
  if (!remarkablePrivacyIsSafe_(readback)
      || !(readback.attendees || []).some(guest => remarkableEmail_(guest.email) === email)) {
    throw new Error('Calendar invitation readback failed.');
  }
  properties.setProperty(processedKey, 'true');
  return true;
}

function onRemarkableRegistrationSubmit(event) {
  return remarkableWithLock_(function () {
    if (!event || !event.source || event.source.getId() !== REMARKABLE_INVITES.formId || !event.response) {
      throw new Error('Unexpected registration trigger source.');
    }
    remarkableForm_();
    return remarkableInviteResponse_(event.response, remarkableActivation_());
  });
}

function reconcileRemarkableRegistrations() {
  return remarkableWithLock_(function () {
    const activation = remarkableActivation_();
    if (Date.now() >= REMARKABLE_INVITES.endMs) return { invited: 0, finished: true };
    const responses = remarkableForm_().getResponses(new Date(activation));
    let invited = 0;
    let failed = 0;
    responses.forEach(function (response) {
      try { if (remarkableInviteResponse_(response, activation)) invited++; }
      catch (_) { failed++; }
    });
    if (failed) throw new Error('Some Calendar invitations failed; reconciliation can retry.');
    return { invited: invited, failed: failed };
  });
}

function remarkableTriggers_() {
  const names = ['onRemarkableRegistrationSubmit', 'reconcileRemarkableRegistrations'];
  const triggers = ScriptApp.getProjectTriggers().filter(trigger => names.includes(trigger.getHandlerFunction()));
  const submit = triggers.filter(trigger => trigger.getHandlerFunction() === names[0]);
  const reconcile = triggers.filter(trigger => trigger.getHandlerFunction() === names[1]);
  if (submit.length > 1 || reconcile.length > 1
      || submit.some(trigger => trigger.getEventType() !== ScriptApp.EventType.ON_FORM_SUBMIT
        || trigger.getTriggerSourceId() !== REMARKABLE_INVITES.formId)
      || reconcile.some(trigger => trigger.getEventType() !== ScriptApp.EventType.CLOCK)) {
    throw new Error('Managed registration triggers differ; inspect without deleting them.');
  }
  return { submit: submit.length, reconcile: reconcile.length };
}

function installRemarkableRegistrationAutomation() {
  return remarkableWithLock_(function () {
    const form = remarkableForm_(true);
    if (Date.now() >= REMARKABLE_INVITES.endMs) throw new Error('The event has already ended.');
    const calendarEvent = remarkableEvent_();
    const triggers = remarkableTriggers_();
    const properties = PropertiesService.getScriptProperties();
    const existing = properties.getProperty(REMARKABLE_INVITES.activationKey);
    if (existing && (!Number.isSafeInteger(Number(existing)) || Number(existing) <= 0 || Number(existing) > Date.now())) {
      throw new Error('Stored activation is invalid.');
    }
    Calendar.Events.patch(remarkablePrivacy_(), REMARKABLE_INVITES.calendarId,
      REMARKABLE_INVITES.eventId, { sendUpdates: 'none' }, { 'If-Match': calendarEvent.etag });
    if (!remarkablePrivacyIsSafe_(remarkableEvent_())) throw new Error('Could not protect Calendar guests.');
    if (!existing) properties.setProperty(REMARKABLE_INVITES.activationKey, String(Date.now()));
    if (!triggers.submit) ScriptApp.newTrigger('onRemarkableRegistrationSubmit').forForm(form).onFormSubmit().create();
    if (!triggers.reconcile) ScriptApp.newTrigger('reconcileRemarkableRegistrations').timeBased().everyHours(6).create();
    const current = remarkableTriggers_();
    if (current.submit !== 1 || current.reconcile !== 1) throw new Error('Registration triggers are incomplete.');
    properties.setProperty(REMARKABLE_INVITES.enabledKey, 'true');
    form.setConfirmationMessage(REMARKABLE_INVITES.confirmation);
    // Installation never reads or replays existing responses.
    return verifyRemarkableRegistrationAutomation();
  });
}

function verifyRemarkableRegistrationAutomation() {
  const form = remarkableForm_();
  const event = remarkableEvent_();
  const activation = remarkableActivation_();
  const triggers = remarkableTriggers_();
  return { formIdMatches: true, eventIdMatches: true, meetConfigured: true,
    formOpen: form.isPublished() && form.isAcceptingResponses(),
    guestPrivacyProtected: remarkablePrivacyIsSafe_(event),
    managedTriggerCount: triggers.submit + triggers.reconcile,
    submitTriggers: triggers.submit, reconciliationTriggers: triggers.reconcile,
    activatedAt: new Date(activation).toISOString(),
    confirmationMatches: form.getConfirmationMessage() === REMARKABLE_INVITES.confirmation };
}

// Explicit operator readback: only the allowlisted status above, no guest data or Meet URL.
function reportRemarkableRegistrationStatus() {
  console.log(JSON.stringify(verifyRemarkableRegistrationAutomation()));
}
