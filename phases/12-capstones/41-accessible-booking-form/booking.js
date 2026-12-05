// Form checking that a screen reader user can follow.
// The browser's own pop-up bubbles are turned off (novalidate), because they are announced inconsistently and vanish.
// Instead the page shows an error summary at the top, an error beside each field, and moves focus to the summary.
const form = document.querySelector('#booking');
const summary = document.querySelector('#summary');
const list = summary.querySelector('ul');
const fields = [...form.querySelectorAll('[data-error]')];

/** Says whether a field fails any of its rules (empty, wrong type, out of range or unreadable). */
function isInvalid(field) {
  return !field.checkValidity();
}

/** Shows the error beside one field and marks the field as invalid for assistive technology. */
function showError(field) {
  const message = document.querySelector('#' + field.id + '-error');
  message.textContent = 'Error: ' + field.dataset.error;
  field.setAttribute('aria-invalid', 'true');
}

/** Removes the error from one field, for example once the person starts correcting it. */
function clearError(field) {
  document.querySelector('#' + field.id + '-error').textContent = '';
  field.removeAttribute('aria-invalid');
}

/** Builds the list of links in the summary, one for each field that has a problem. */
function fillSummary(bad) {
  list.replaceChildren();
  for (const field of bad) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = '#' + field.id;
    link.textContent = field.dataset.error;
    item.append(link);
    list.append(item);
  }
}

/** Checks every field. If something is wrong, stops the send, shows the summary and moves focus to it. */
function onSubmit(event) {
  const bad = fields.filter(isInvalid);
  for (const field of fields) clearError(field);
  if (bad.length === 0) {
    summary.hidden = true;
    return;
  }
  event.preventDefault();
  bad.forEach(showError);
  fillSummary(bad);
  summary.hidden = false;
  summary.focus();
}

/** A link in the summary moves focus to its field. A plain jump to the id is not enough in every browser. */
function onSummaryClick(event) {
  const link = event.target.closest('a');
  if (!link) return;
  event.preventDefault();
  document.querySelector(link.getAttribute('href')).focus();
}

form.addEventListener('submit', onSubmit);
summary.addEventListener('click', onSummaryClick);
for (const field of fields) field.addEventListener('input', () => clearError(field));
