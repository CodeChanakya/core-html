// A notes page that remembers. Notes live in localStorage, the draft in sessionStorage.
// localStorage keeps data until it is cleared. sessionStorage keeps it for this tab only.
const KEY = 'core-html-notes';
const DRAFT = 'core-html-draft';
const form = document.querySelector('#note-form');
const field = document.querySelector('#note');
const list = document.querySelector('#notes');
const count = document.querySelector('#count');
const empty = document.querySelector('#empty');
const status = document.querySelector('#status');

/**
 * Reads the saved notes. Storage can be switched off or full, and the saved text can be damaged,
 * so every read is wrapped and falls back to an empty list.
 */
function load() {
  try {
    const notes = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(notes) ? notes : [];
  } catch {
    return [];
  }
}

/** Saves the notes. Returns false if the browser refused, so the page can say so. */
function save(notes) {
  try {
    localStorage.setItem(KEY, JSON.stringify(notes));
    return true;
  } catch {
    return false;
  }
}

/** Draws the whole list. Note text goes in as text, never as HTML, so nothing a user types can run as code. */
function render() {
  const notes = load();
  list.replaceChildren();
  for (const note of notes) {
    const item = document.createElement('li');
    const text = document.createElement('span');
    text.className = 'text';
    text.textContent = note.text;
    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'del';
    del.textContent = 'Delete';
    del.setAttribute('aria-label', 'Delete note: ' + note.text);
    del.addEventListener('click', () => {
      save(load().filter((n) => n.id !== note.id));
      render();
      status.textContent = 'Deleted.';
    });
    item.append(text, del);
    list.append(item);
  }
  count.textContent = notes.length === 1 ? '1 note' : notes.length + ' notes';
  empty.hidden = notes.length > 0;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = field.value.trim();
  if (!text) { status.textContent = 'Write something first.'; return; }
  const notes = load();
  notes.unshift({ id: Date.now() + '-' + Math.random().toString(16).slice(2), text });
  if (!save(notes)) { status.textContent = 'Could not save: the browser blocked storage.'; return; }
  field.value = '';
  sessionStorage.removeItem(DRAFT);
  render();
  status.textContent = 'Saved.';
  field.focus();
});

// The draft survives a reload, but not closing the tab.
field.value = sessionStorage.getItem(DRAFT) || '';
field.addEventListener('input', () => sessionStorage.setItem(DRAFT, field.value));

document.querySelector('#clear').addEventListener('click', () => {
  localStorage.removeItem(KEY);
  render();
  status.textContent = 'All notes deleted.';
});

render();
