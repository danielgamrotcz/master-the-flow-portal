// Permanent event contract: the completed event has an archive and no registration CTA.
// The local prototype and draft creator remain inert and separate from it.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const spec = JSON.parse(read('tools/remarkable-draft/form.json'));
const creator = read('tools/remarkable-draft/form.gs');
const landing = read('show-and-tell/remarkable/index.html');
const preview = read('show-and-tell/remarkable/registrace.html');
const client = read('show-and-tell/remarkable/preview.js');
assert.equal(spec.published, false);
assert.equal(spec.date, '2026-12-13');
assert.equal(spec.durationMinutes, 90);
assert.equal(spec.questions.length, 6);
assert.equal(spec.questions.at(-1).id, 'question');
assert.equal(spec.questions.at(-1).required, false);
assert.ok(!preview.includes('<form'), 'Even a JS failure must never submit personal fields to a URL');
for (const forbidden of [/fetch\s*\(/, /localStorage/, /sessionStorage/, /sendBeacon/, /XMLHttpRequest/]) assert.doesNotMatch(client, forbidden);
assert.doesNotMatch(creator, /\b(?:CalendarApp|GmailApp|MailApp|ScriptApp|UrlFetchApp)\s*\./);
assert.doesNotMatch(creator, /\.getResponses\s*\(/);
assert.doesNotMatch(landing, /og-default|registered-count|api\/show-and-tell/);
const live = JSON.parse(read('tools/remarkable-draft/registration-live.json'));
assert.equal(live.published, true);
assert.match(live.respondentUrl, /^https:\/\/docs\.google\.com\/forms\/d\/e\/[A-Za-z0-9_-]+\/viewform\?usp=header$/);
for (const attr of ['og:image', 'twitter:image']) assert.ok(landing.includes(`"${attr}" content="https://mastertheflow.cz/event-cards/evt-2026-12-13-remarkable-v-praxi.png?v=`));
assert.doesNotMatch(landing, /Přihlásit se|#registrace|docs\.google\.com\/forms/);
assert.ok(!landing.includes(live.respondentUrl));
assert.match(landing, /<dt>Proběhlo<\/dt>/);
assert.match(landing, /Časy odpovídají přepisu/);
assert.doesNotMatch(landing, /pracovní náhled|registrační předloh/i);
assert.ok(landing.includes('Neděle 13. prosince 2026'));
assert.doesNotMatch(landing, /českého času/);
assert.ok(!landing.includes('den ještě potvrdíme'));
for (const q of spec.questions) assert.ok(preview.replaceAll('\u00a0', ' ').includes(q.title), q.id);
const events = JSON.parse(read('data/events.json')).events;
const active = events.filter(event => event.id === 'evt-2026-12-13-remarkable-v-praxi');
assert.equal(active.length, 1);
assert.equal(active[0].status, 'Proběhlo');
assert.equal(active[0].registration_url, null);
assert.equal(active[0].registration_page_url, null);
assert.equal(active[0].program.length, 9);
assert.match(active[0].recording_url, /^https:\/\/drive\.google\.com\/file\/d\//);
assert.ok(landing.includes(active[0].recording_url));
assert.equal(active[0].links.length, 3);
for (const link of active[0].links) assert.ok(landing.includes(link.url));
assert.equal(active[0].is_paid, false);
assert.equal(active[0].portal_hidden, false);
assert.equal(active[0].detail_url, '/show-and-tell/remarkable/');
assert.equal(active[0].time_from, '09:00');
assert.equal(active[0].time_to, '10:30');
const png = fs.readFileSync(path.join(root, 'show-and-tell/remarkable/share-card.png'));
assert.equal(png.subarray(1, 4).toString(), 'PNG');
assert.equal(png.readUInt32BE(16), 1200);
assert.equal(png.readUInt32BE(20), 630);

// Execute the actual creator against a strict no-network Forms contract.
const calls = [];
const properties = new Map();
let published = false;
let accepting = false;
const items = [];
function item(type) {
  const x = { type, id: items.length + 1, title: '', required: false, choices: [], other: false,
    setTitle(v) { this.title = v; return this; }, setRequired(v) { this.required = v; return this; },
    setHelpText(v) { this.help = v; return this; }, setValidation(v) { this.validation = v; return this; },
    setChoiceValues(v) { this.choices = v.map(value => ({ getValue: () => value })); return this; },
    showOtherOption(v) { this.other = v; return this; },
    createChoice(value, target) { return { getValue: () => value, getGotoPage: () => target }; },
    setChoices(v) { this.choices = v; return this; },
    getType() { return this.type; }, getTitle() { return this.title; }, isRequired() { return this.required; },
    getId() { return this.id; }, getPageNavigationType() { return 'CONTINUE'; }, asPageBreakItem() { return this; },
    getChoices() { return this.choices; }, hasOtherOption() { return this.other; },
    asTextItem() { return this; }, asCheckboxItem() { return this; }, asMultipleChoiceItem() { return this; }, asParagraphTextItem() { return this; }
  }; items.push(x); return x;
}
const form = {
  getId: () => 'synthetic-draft', getEditUrl: () => 'https://forms.example/synthetic/edit',
  getTitle: () => spec.title, supportsAdvancedResponderPermissions: () => true,
  isPublished: () => published, getItems: () => items,
  isAcceptingResponses: () => accepting,
  setAcceptingResponses(value) { accepting = value; calls.push(['setAcceptingResponses', value]); return form; },
  addTextItem: () => item('TEXT'), addCheckboxItem: () => item('CHECKBOX'),
  addMultipleChoiceItem: () => item('MULTIPLE_CHOICE'), addPageBreakItem: () => item('PAGE_BREAK'),
  addParagraphTextItem: () => item('PARAGRAPH_TEXT'),
};
for (const name of ['setDescription', 'setCollectEmail', 'setLimitOneResponsePerUser', 'setAllowResponseEdits', 'setPublishingSummary', 'setIsQuiz', 'setShuffleQuestions', 'setProgressBar', 'setConfirmationMessage']) {
  form[name] = value => { calls.push([name, value]); return form; };
}
const context = vm.createContext({
  FormApp: {
    create(title, isPublished) { assert.equal(title, spec.title); assert.equal(isPublished, false); calls.push(['create', false]); return form; },
    openById(id) { assert.equal(id, 'synthetic-draft'); return form; },
    createTextValidation() { return { requireTextIsEmail() { return this; }, build() { return 'email-validation'; } }; }
  },
  PropertiesService: { getScriptProperties: () => ({ getProperty: key => properties.get(key), setProperty: (key, value) => properties.set(key, value) }) }
});
vm.runInContext(creator, context);
const result = vm.runInContext('createRemarkableDraft()', context);
assert.equal(result.published, false);
assert.equal(result.questions.length, 6);
assert.equal(items[1].validation, 'email-validation');
assert.equal(items[2].other, true);
const offer = items.find(x => x.type === 'MULTIPLE_CHOICE');
const demoPage = items.find(x => x.title === 'Vaše ukázka');
const questionPage = items.find(x => x.title === 'Vaše otázka');
assert.equal(offer.choices[0].getGotoPage(), demoPage);
assert.equal(offer.choices[1].getGotoPage(), demoPage);
assert.equal(offer.choices[2].getGotoPage(), questionPage, 'A viewer must reach Q&A without offering a demo');
assert.equal(items.at(-1).required, false);
for (const name of ['setCollectEmail', 'setLimitOneResponsePerUser', 'setPublishingSummary', 'setIsQuiz', 'setShuffleQuestions']) assert.ok(calls.some(([key, value]) => key === name && value === false));
const count = calls.length;
vm.runInContext('createRemarkableDraft()', context);
assert.equal(calls.length, count, 'Repeat invocation must read back the same form without configuring or duplicating it');
published = true;
assert.throws(() => vm.runInContext('createRemarkableDraft()', context), /published/);
assert.equal(calls.length, count, 'A published existing form must remain untouched');
published = false;
const originalViewerChoice = offer.choices[2];
offer.choices[2] = offer.createChoice(spec.questions[3].options[2], demoPage);
assert.throws(() => vm.runInContext('readRemarkableDraft()', context), /Choice navigation differs/);
offer.choices[2] = originalViewerChoice;
const originalNavigation = questionPage.getPageNavigationType;
questionPage.getPageNavigationType = () => 'RESTART';
assert.throws(() => vm.runInContext('readRemarkableDraft()', context), /Section navigation differs/);
questionPage.getPageNavigationType = originalNavigation;
items.at(-1).title = 'Changed outside the script';
assert.throws(() => vm.runInContext('createRemarkableDraft()', context), /readback differs/);
assert.equal(calls.length, count, 'An incomplete or edited draft must not cause a new form');

// Exercise review-only preview behavior, including a missing/invalid choice.
const previewModule = { exports: {} };
vm.runInNewContext(client, { module: previewModule });
for (const [value, expected] of [['0', true], ['1', true], ['2', false], ['', false], [undefined, false], ['unexpected', false]]) assert.equal(previewModule.exports.offersDemo(value), expected);
// Regression: browser-restored Other selection must enable its text input.
const element = () => ({ hidden: true, disabled: true, required: false, checked: false, addEventListener() {} });
const elements = Object.fromEntries(['demo-question', 'demo', 'usage-other', 'usage-other-text', 'preview-status', 'preview-check'].map(id => [id, element()]));
elements['usage-other'].checked = true;
vm.runInNewContext(client, { document: { getElementById: id => elements[id], querySelectorAll: () => [] } });
assert.equal(elements['usage-other-text'].disabled, false);
assert.equal(elements['usage-other-text'].required, true);
console.log('PASS reMarkable draft: unpublished creator, idempotency, branching, email validation, private preview, metadata and public replay without registration');
