# Solutions · Project 34 · Best-Practice Audit

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 3: Softer colours

File: [`ex03.html`](ex03.html) and [`ex03.css`](ex03.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Best-Practice Audit</title>
  <link rel="stylesheet" href="style.css">
  <script src="../audit.js" defer></script>
</head>
<body>
  <header>
    <h1>Best-Practice Audit</h1>
  </header>
  <main>
    <p>Paste a page of HTML and the audit checks it against twelve rules from this course. It reads the HTML as text and never runs it.</p>

    <p>
      <label for="source">HTML to check</label>
      <textarea id="source" rows="12" spellcheck="false"></textarea>
    </p>
    <p class="row">
      <button type="button" class="btn" id="audit">Audit</button>
      <button type="button" class="btn secondary" id="load-bad">Load a page with problems</button>
      <button type="button" class="btn secondary" id="load-good">Load a clean page</button>
    </p>

    <section aria-labelledby="h-res">
      <h2 id="h-res">Result</h2>
      <p id="summary" role="status" class="big">Nothing checked yet.</p>
      <ol id="results"></ol>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #33691e; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 44rem; margin: 0 auto; padding: 1rem; }
h2 { color: #33691e; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

label { display: block; font-weight: 600; margin-bottom: 0.25rem; }
textarea { width: 100%; font: 0.9rem ui-monospace, Consolas, monospace; padding: 0.5rem 0.6rem; border: 2px solid #4a5560; border-radius: 6px; }
.row { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.btn { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: #33691e; color: #ffffff; border: 2px solid #33691e; border-radius: 8px; cursor: pointer; }
.btn.secondary { background-color: #ffffff; color: #33691e; }
.big { font-size: 1.25rem; font-weight: 600; }

#results { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.35rem; }
#results li { padding: 0.4rem 0.75rem; border-left: 6px solid #c4ccd4; border-radius: 4px; background-color: #f5f7f8; }
#results li[data-result="pass"] { border-left-color: #1565c0; }
#results li[data-result="fail"] { border-left-color: #b3261e; background-color: #fff3e0; }
```

## Exercise 4: A main landmark rule

File: [`ex04.html`](ex04.html) and [`ex04.css`](ex04.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Best-Practice Audit</title>
  <link rel="stylesheet" href="style.css">
  <script src="../audit.js" defer></script>
</head>
<body>
  <header>
    <h1>Best-Practice Audit</h1>
  </header>
  <main>
    <p>Paste a page of HTML and the audit checks it against twelve rules from this course. It reads the HTML as text and never runs it.</p>

    <p>
      <label for="source">HTML to check</label>
      <textarea id="source" rows="12" spellcheck="false"></textarea>
    </p>
    <p class="row">
      <button type="button" class="btn" id="audit">Audit</button>
      <button type="button" class="btn secondary" id="load-bad">Load a page with problems</button>
      <button type="button" class="btn secondary" id="load-good">Load a clean page</button>
    </p>

    <section aria-labelledby="h-res">
      <h2 id="h-res">Result</h2>
      <p id="summary" role="status" class="big">Nothing checked yet.</p>
      <ol id="results"></ol>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #33691e; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 44rem; margin: 0 auto; padding: 1rem; }
h2 { color: #33691e; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

label { display: block; font-weight: 600; margin-bottom: 0.25rem; }
textarea { width: 100%; font: 0.9rem ui-monospace, Consolas, monospace; padding: 0.5rem 0.6rem; border: 2px solid #4a5560; border-radius: 6px; }
.row { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.btn { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: #33691e; color: #ffffff; border: 2px solid #33691e; border-radius: 8px; cursor: pointer; }
.btn.secondary { background-color: #ffffff; color: #33691e; }
.big { font-size: 1.25rem; font-weight: 600; }

#results { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.35rem; }
#results li { padding: 0.4rem 0.75rem; border-left: 6px solid #c4ccd4; border-radius: 4px; background-color: #f5f7f8; }
#results li[data-result="pass"] { border-left-color: #2e7d32; }
#results li[data-result="fail"] { border-left-color: #b3261e; background-color: #fdf0ef; }
```

