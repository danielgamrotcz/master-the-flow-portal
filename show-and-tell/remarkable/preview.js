// Review-only: no form submission, network, persistence or analytics.
(() => {
  const offersDemo = value => value === '0' || value === '1';
  if (typeof module !== 'undefined') module.exports = { offersDemo };
  if (typeof document === 'undefined') return;

  const demo = document.getElementById('demo-question');
  const description = document.getElementById('demo');
  const other = document.getElementById('usage-other');
  const otherText = document.getElementById('usage-other-text');
  const status = document.getElementById('preview-status');
  const offerInputs = [...document.querySelectorAll('input[name="offer"]')];
  function updateOffer() {
    const selected = offerInputs.find(input => input.checked);
    const show = offersDemo(selected && selected.value);
    demo.hidden = !show;
    description.disabled = !show;
    description.required = show;
    status.hidden = true;
  }
  offerInputs.forEach(input => input.addEventListener('change', updateOffer));
  function updateOther() {
    otherText.disabled = !other.checked;
    otherText.required = other.checked;
  }
  other.addEventListener('change', updateOther);
  document.getElementById('preview-check').addEventListener('click', () => {
    const fields = [...document.querySelectorAll('input, textarea')];
    const invalid = fields.find(field => !field.disabled && !field.checkValidity());
    if (invalid) { invalid.reportValidity(); return; }
    status.hidden = false;
    status.textContent = 'Předloha je vyplněná. Toto je pouze náhled: žádná odpověď se neodeslala ani neuložila.';
  });
  updateOffer();
  updateOther();
  if (typeof window !== 'undefined') window.addEventListener('pageshow', () => {
    updateOffer();
    updateOther();
  });
})();
