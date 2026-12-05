// Works out the WCAG contrast ratio between a text color and a background color.

const fgText = document.querySelector('#fg-text');
const bgText = document.querySelector('#bg-text');
const fgPick = document.querySelector('#fg-pick');
const bgPick = document.querySelector('#bg-pick');
const ratioOut = document.querySelector('#ratio');
const preview = document.querySelector('#preview');
const errorBox = document.querySelector('#error');
const verdicts = document.querySelectorAll('[data-test]');

/**
 * Turns "#fff" or "#1a1a1a" into [r, g, b] numbers from 0 to 255.
 * Returns null when the text is not a valid color, so the caller can show an error.
 */
function parseHex(text) {
  const match = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text.trim());
  if (!match) return null;
  let hex = match[1];
  if (hex.length === 3) hex = [...hex].map((c) => c + c).join('');
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
}

/** The relative luminance of a color: how bright it looks to a person, from 0 (black) to 1 (white). */
function luminance([r, g, b]) {
  const [R, G, B] = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

/** The contrast ratio: lighter plus 0.05, divided by darker plus 0.05. It runs from 1 to 21. */
function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Reads both fields, and shows either the result or a message about what is wrong. */
function update() {
  const fg = parseHex(fgText.value);
  const bg = parseHex(bgText.value);
  fgText.setAttribute('aria-invalid', String(!fg));
  bgText.setAttribute('aria-invalid', String(!bg));
  if (!fg || !bg) {
    errorBox.textContent = 'Enter each color like #1a1a1a or #fff.';
    return;
  }
  errorBox.textContent = '';
  const ratio = contrast(fg, bg);
  ratioOut.textContent = ratio.toFixed(2) + ':1';
  for (const cell of verdicts) {
    cell.textContent = ratio >= Number(cell.dataset.test) ? 'Pass' : 'Fail';
  }
  preview.style.color = fgText.value;
  preview.style.backgroundColor = bgText.value;
  if (fgText.value.length === 7) fgPick.value = fgText.value.toLowerCase();
  if (bgText.value.length === 7) bgPick.value = bgText.value.toLowerCase();
}

fgText.addEventListener('input', update);
bgText.addEventListener('input', update);
fgPick.addEventListener('input', () => { fgText.value = fgPick.value; update(); });
bgPick.addEventListener('input', () => { bgText.value = bgPick.value; update(); });

for (const button of document.querySelectorAll('[data-fg]')) {
  button.addEventListener('click', () => {
    fgText.value = button.dataset.fg;
    bgText.value = button.dataset.bg;
    update();
  });
}

update();
