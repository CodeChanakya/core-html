// A small sketchpad. The canvas is a grid of pixels; this script paints on it.
const canvas = document.querySelector('#pad');
const ctx = canvas.getContext('2d');
const size = document.querySelector('#size');
const sizeOut = document.querySelector('#size-out');
const swatches = document.querySelectorAll('.swatch');
let color = '#1a1a1a';
let drawing = false;

/** Fills the whole canvas with white, so the drawing has a background and can be saved. */
function clearPad() {
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

/**
 * Turns a pointer position on the screen into a position on the canvas.
 * The canvas can be shown smaller than its real size, so the position is scaled.
 */
function point(event) {
  const box = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - box.left) * (canvas.width / box.width),
    y: (event.clientY - box.top) * (canvas.height / box.height),
  };
}

canvas.addEventListener('pointerdown', (event) => {
  drawing = true;
  canvas.setPointerCapture(event.pointerId);
  const p = point(event);
  ctx.strokeStyle = color;
  ctx.lineWidth = Number(size.value);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(p.x, p.y);
  ctx.lineTo(p.x + 0.01, p.y); // a click leaves a dot
  ctx.stroke();
});

canvas.addEventListener('pointermove', (event) => {
  if (!drawing) return;
  const p = point(event);
  ctx.lineTo(p.x, p.y);
  ctx.stroke();
});

for (const type of ['pointerup', 'pointercancel']) {
  canvas.addEventListener(type, () => { drawing = false; });
}

for (const button of swatches) {
  button.style.borderLeftColor = button.dataset.color;
  button.addEventListener('click', () => {
    color = button.dataset.color;
    swatches.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
  });
}

size.addEventListener('input', () => { sizeOut.textContent = size.value; });
document.querySelector('#clear').addEventListener('click', clearPad);

// Stamps work from the keyboard, for people who cannot drag with a mouse.
document.querySelector('#stamp-circle').addEventListener('click', () => {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(320, 60, 30, 0, Math.PI * 2);
  ctx.fill();
});
document.querySelector('#stamp-square').addEventListener('click', () => {
  ctx.fillStyle = color;
  ctx.fillRect(290, 150, 60, 60);
});

clearPad();
