# 31 · Notes with Storage

**Phase 10 · Web APIs** &nbsp;|&nbsp; **Level:** Intermediate &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: localStorage, sessionStorage, JSON, Safe text insertion &nbsp;|&nbsp; Course material: Topic 53

---

## The problem

Without storage a page forgets everything the moment it is closed. The browser can keep small amounts of text for a site, in two places: localStorage, which stays until it is cleared, and sessionStorage, which belongs to one tab and disappears with it.

This page keeps notes in localStorage as a JSON list and the half-typed draft in sessionStorage. It handles the two things that go wrong with storage: it can be switched off or full, and the saved text can be damaged. It also inserts note text as text, never as HTML, so something a user types cannot run as code.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-31.svg"><img alt="Flow of Project 31, Notes with Storage, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-31.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A notebook left on a desk: close the lid and it is still there tomorrow, while a sticky note on the cover is only for today. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Storage is synchronous, limited to a few megabytes, shared by every script on the origin and visible to the user. It is for small preferences and drafts. For larger or structured data, IndexedDB; for anything secret, a server. |

<details>
<summary>Text version of the flow</summary>

1. **A note is typed and saved** (Input): The form submit is caught, the text is checked and added to the saved list. (`submit, preventDefault`)
2. **The list is turned into text** (Work): JSON.stringify makes one string, because storage can hold only strings. (`JSON.stringify, setItem`)
3. **The page is redrawn from storage** (Work): Every render reads the saved list again. Storage is the one source of truth. (`getItem, render()`)
4. **Failure is expected** (Check): Blocked storage, full storage and damaged text are all handled, not assumed away. (`try, catch`)
5. **Text, not code** (Result): Each note goes into the page as text, so markup a user types is shown and never run. (`textContent`)

</details>

## Read in this order

| Step | File | What to look for |
|---|---|---|
| 1 | [`index.html`](index.html) | The page. Read it top to bottom; the notes below explain every line. |
| 2 | [`style.css`](style.css) | The styles. Short on purpose; each rule has a comment. |

## What you will see

<p align="center"><img alt="How the page looks when it first opens" src="preview.png" width="640"></p>

## Run it

Nothing to install. Open `index.html` in any browser: double-click the file, or drag it onto a browser window. Edit it in any text editor, save, and reload the tab.

## The code

**index.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Notes with Storage</title>
  <link rel="stylesheet" href="style.css">
  <script src="notes.js" defer></script>
</head>
<body>
  <header>
    <h1>Notes with Storage</h1>
  </header>
  <main>
    <p>Write a note and save it. Close the tab, come back, and it is still here. It is stored in this browser only, and never sent anywhere.</p>

    <form id="note-form">
      <p>
        <label for="note">New note</label>
        <textarea id="note" name="note" rows="3"></textarea>
      </p>
      <p class="row">
        <button type="submit" class="btn">Save note</button>
        <button type="button" class="btn secondary" id="clear">Delete all</button>
      </p>
    </form>
    <p id="status" role="status"></p>

    <section aria-labelledby="h-notes">
      <h2 id="h-notes">Your notes <span id="count" class="count">0 notes</span></h2>
      <p id="empty">No notes yet.</p>
      <ul id="notes"></ul>
    </section>
  </main>
</body>
</html>
```

**style.css**

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #ad1457; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #ad1457; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
[hidden] { display: none; }

label { display: block; font-weight: 600; margin-bottom: 0.25rem; }
textarea { width: 100%; font: inherit; padding: 0.5rem 0.6rem; border: 2px solid #4a5560; border-radius: 6px; }
.row { display: flex; gap: 0.5rem; }
.btn { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: #ad1457; color: #ffffff; border: 2px solid #ad1457; border-radius: 8px; cursor: pointer; }
.btn.secondary { background-color: #ffffff; color: #ad1457; }
.count { font-size: 0.9rem; font-weight: 400; color: #4a5560; }

#notes { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.5rem; }
#notes li { display: flex; justify-content: space-between; align-items: center; gap: 1rem; padding: 0.6rem 0.75rem; border: 1px solid #c4ccd4; border-radius: 8px; }
.text { overflow-wrap: anywhere; white-space: pre-wrap; }
.del { font: inherit; padding: 0.2rem 0.6rem; background-color: #ffffff; color: #1a1a1a; border: 2px solid #4a5560; border-radius: 6px; cursor: pointer; }
```

## What every part does

| Code | What it does |
|---|---|
| `localStorage.setItem(key, value)` | Saves a string under a name. It stays after the tab and the browser are closed, until the user or the site clears it. |
| `localStorage.getItem(key)` | Reads it back, or null if nothing is saved under that name. |
| `JSON.stringify and JSON.parse` | Storage holds only strings, so a list of objects is turned into text on the way in and back into a list on the way out. |
| `try { ... } catch { ... }` | Reading and writing can throw: storage may be blocked in private mode, full, or the text may not be valid JSON. The page falls back to an empty list. |
| `sessionStorage` | The same API, but each tab has its own and it is deleted when the tab closes. A good home for an unsent draft. |
| `textContent, not innerHTML` | Puts the text in as characters. If a note contains <b> or a script tag, it is shown, not run. |
| `event.preventDefault()` | Stops the form submit from reloading the page, so the script can handle it. |
| `replaceChildren()` | Empties the list, so the whole list can be redrawn from what is saved. One source of truth: the storage. |
| `aria-label on Delete` | Each button names its note, so a screen reader does not read twenty buttons that all say "Delete". |
| `role="status"` | Announces "Saved." or "Deleted." without moving focus. |
| `What not to store` | Passwords, tokens and personal data. Anything in storage can be read by any script on the same site, and by anyone at the computer. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 2, 3 and 4 have solutions. Try them first.

## Next

Next: [32 Worker Counter](../32-worker-counter/README.md) moves heavy work off the page into a Web Worker, so the page does not freeze.
