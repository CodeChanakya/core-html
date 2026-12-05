// Two small keyboard patterns: a disclosure that closes with Escape, and moving focus on purpose.

// Any button with data-toggle="panel-id" shows and hides that panel.
for (const button of document.querySelectorAll('[data-toggle]')) {
  const panel = document.getElementById(button.dataset.toggle);
  const box = button.closest('.disclosure');

  button.addEventListener('click', () => {
    const opening = panel.hidden;
    panel.hidden = !opening;
    button.setAttribute('aria-expanded', String(opening));
  });

  // Escape closes the panel and puts focus back on the button that opened it.
  box.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) {
      panel.hidden = true;
      button.setAttribute('aria-expanded', 'false');
      button.focus();
    }
  });
}

// A button with data-focus="id" moves keyboard focus to that element.
// The target needs tabindex="-1": focusable by script, but not part of the Tab order.
for (const button of document.querySelectorAll('[data-focus]')) {
  button.addEventListener('click', () => {
    document.getElementById(button.dataset.focus).focus();
  });
}
