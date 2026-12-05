// Text is not bytes. This page shows the same text at four levels: bytes, code points, UTF-16 units and graphemes.
const input = document.querySelector('#text');
const out = {
  bytes: document.querySelector('#n-bytes'),
  points: document.querySelector('#n-points'),
  units: document.querySelector('#n-units'),
  graphemes: document.querySelector('#n-graphemes'),
};
const hex = document.querySelector('#hex');
const points = document.querySelector('#points');
const escaped = document.querySelector('#escaped');
const mojibake = document.querySelector('#mojibake');

/** Turns text into UTF-8 bytes, the form a file or a network connection carries. */
function toBytes(text) {
  return new TextEncoder().encode(text);
}

/** Counts what a person sees as one character, such as an emoji made of several parts. */
function countGraphemes(text) {
  return [...new Intl.Segmenter('en', { granularity: 'grapheme' }).segment(text)].length;
}

/** Lists code points as U+ numbers. Spreading a string walks code points, not UTF-16 units. */
function listPoints(text) {
  return [...text].map((c) => 'U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')).join(' ');
}

/** Writes text so it is safe to place inside HTML: the five special characters become entities. */
function escapeHtml(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/** Reads UTF-8 bytes with the wrong table (windows-1252). This is how "é" becomes "Ã©". */
function garble(bytes) {
  return new TextDecoder('windows-1252').decode(bytes);
}

/** Recomputes every number and every view from the current text. */
function update() {
  const text = input.value;
  const bytes = toBytes(text);
  out.bytes.textContent = String(bytes.length);
  out.points.textContent = String([...text].length);
  out.units.textContent = String(text.length);
  out.graphemes.textContent = String(countGraphemes(text));
  hex.textContent = [...bytes].map((b) => b.toString(16).padStart(2, '0')).join(' ');
  points.textContent = listPoints(text);
  escaped.textContent = escapeHtml(text);
  mojibake.textContent = garble(bytes);
}

input.addEventListener('input', update);
update();
