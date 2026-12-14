const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const app = read('app.js');
const source = (start, end) => {
  const from = app.indexOf(start);
  const to = app.indexOf(end, from);
  assert.ok(from >= 0 && to > from);
  return app.slice(from, to);
};
const fixedNow = Date.parse('2026-12-14T12:00:00Z');
const elements = new Map();
const element = id => {
  if (!elements.has(id)) elements.set(id, { querySelector: () => ({ addEventListener() {} }) });
  return elements.get(id);
};
const state = { events: [] };
const context = vm.createContext({
  $: element,
  Date: class extends Date { static now() { return fixedNow; } },
  URL,
  state,
  location: { hash: '#events' },
  history: { replaceState() {} },
  formatDateLong: date => date,
  esc: value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;'),
  trackEvent() {},
  show() {},
});
vm.runInContext([
  'let _preEventHash;',
  source('function renderCardLinks(', '/* ===== OBRÁZKY'),
  source('/* ===== EVENTS ===== */', 'async function shareEvent('),
].join('\n'), context);

const render = ev => {
  state.events = [ev];
  const card = context.renderEventCardEl(ev);
  context.showEvent(ev.id);
  const meta = element('event-ov-meta').innerHTML;
  const detail = element('event-ov-content').innerHTML;
  const badges = card.match(/<div class="event-badges">.*?<\/div>/)?.[0];
  assert.ok(badges);
  assert.ok(meta.includes(badges), ev.id);
  return { card, detail, badges };
};

const events = JSON.parse(read('data/events.json')).events;
const auditable = events.filter(ev => !ev.portal_hidden && ev.date < '2026-12-14' && !ev.status);
assert.ok(auditable.length > 0);
for (const ev of auditable) {
  const { card, detail, badges } = render(ev);
  assert.match(badges, />Proběhlo</);
  assert.doesNotMatch(card, /event-card-register|>Zdarma</);
  if (ev.recording_url) {
    assert.match(badges, />Záznam</);
    assert.ok(detail.includes(context.esc(ev.recording_url)));
  } else if (ev.is_paid && ev.registration_url) {
    assert.ok(badges.includes(`Záznam · ${ev.price}`));
    assert.match(detail, />Koupit záznam</);
    assert.ok(detail.includes(context.esc(ev.registration_url)));
  }
}

const webinar = events.find(ev => ev.id === 'evt-2026-12-13-remarkable-v-praxi');
const archive = render(webinar);
assert.match(archive.badges, />Proběhlo<.*>Záznam</);
assert.ok(archive.detail.includes(context.esc(webinar.links[0].url)));
assert.ok(archive.detail.indexOf('event-cta-row') < archive.detail.indexOf('event-program'));
assert.equal((archive.detail.match(/event-prog-time/g) || []).length, 9);

const upcoming = {
  id: 'test-2027',
  title: 'Budoucí akce',
  date: '2027-01-10',
  registration_url: 'https://example.com/register',
  registration_page_url: '/test-event/',
  is_paid: false,
};
const free = render(upcoming);
assert.match(free.badges, />Zdarma</);
assert.match(free.card, /href="\/test-event\/"[^>]*>Registrovat se/);
assert.match(free.detail, /href="https:\/\/example\.com\/register"[^>]*>Registrovat se/);
assert.equal(context.splitEvents([upcoming]).upcoming.length, 1);

const pageOnly = render({ ...upcoming, registration_url: null, detail_url: '/test-event/' });
assert.match(pageOnly.detail, /href="\/test-event\/">Registrovat se/);
assert.equal((pageOnly.detail.match(/href="\/test-event\/"/g) || []).length, 1);

const paid = render({ ...upcoming, is_paid: true, price: '790 Kč' });
assert.match(paid.badges, />790 Kč</);
assert.match(paid.card, />Koupit \/ rezervovat/);
assert.match(paid.detail, />Koupit \/ rezervovat</);

const cancelled = { ...upcoming, status: 'Zrušeno' };
const cancelledView = render(cancelled);
assert.equal(context.splitEvents([cancelled]).past.length, 1);
assert.match(cancelledView.badges, />Zrušeno</);
assert.doesNotMatch(cancelledView.card, /event-card-register/);
assert.doesNotMatch(cancelledView.detail, /example\.com\/register/);

console.log('PASS event presentation: shared archive state, available recordings, price and registration');
