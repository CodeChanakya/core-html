# Solutions · Project 31 · Notes with Storage

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 2: A 200 character limit

File: [`ex02.html`](ex02.html) and [`ex02.css`](ex02.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Notes with Storage</title>
  <link rel="stylesheet" href="style.css">
  <script src="../notes.js" defer></script>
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
        <textarea id="note" name="note" rows="3" maxlength="200" aria-describedby="hint"></textarea>
      </p>
      <p id="hint" class="hint">At most 200 characters.</p>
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

Styles:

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
.hint { color: #4a5560; font-size: 0.9rem; margin-top: 0; }
```

## Exercise 3: Red delete buttons

File: [`ex03.html`](ex03.html) and [`ex03.css`](ex03.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Notes with Storage</title>
  <link rel="stylesheet" href="style.css">
  <script src="../notes.js" defer></script>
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

Styles:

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
.del { color: #b3261e; border-color: #b3261e; font-weight: 600; }
```

## Exercise 4: Newest first

File: [`ex04.html`](ex04.html) and [`ex04.css`](ex04.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Notes with Storage</title>
  <link rel="stylesheet" href="style.css">
  <script src="../notes.js" defer></script>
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

Styles:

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

