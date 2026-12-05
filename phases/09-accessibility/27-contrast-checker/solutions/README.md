# Solutions · Project 27 · Contrast Checker

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 1: A fourth preset

File: [`ex01.html`](ex01.html) and [`ex01.css`](ex01.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Contrast Checker</title>
  <link rel="stylesheet" href="style.css">
  <script src="../contrast.js" defer></script>
</head>
<body>
  <header>
    <h1>Contrast Checker</h1>
  </header>
  <main>
    <p>Enter a text color and a background color. The page works out the contrast ratio and says which WCAG levels it meets.</p>

    <section aria-labelledby="h-colors">
      <h2 id="h-colors">Colors</h2>
      <div class="pair">
        <div class="field">
          <label for="fg-text">Text color</label>
          <input type="text" id="fg-text" value="#1a1a1a" autocomplete="off" spellcheck="false" aria-describedby="error">
          <input type="color" id="fg-pick" value="#1a1a1a" aria-label="Text color picker">
        </div>
        <div class="field">
          <label for="bg-text">Background color</label>
          <input type="text" id="bg-text" value="#ffffff" autocomplete="off" spellcheck="false" aria-describedby="error">
          <input type="color" id="bg-pick" value="#ffffff" aria-label="Background color picker">
        </div>
      </div>
      <p id="error" class="error" role="alert"></p>
      <p class="presets">
        Try:
        <button type="button" class="preset" data-fg="#767676" data-bg="#ffffff">Gray on white</button>
        <button type="button" class="preset" data-fg="#ffffff" data-bg="#0b4f9c">White on blue</button>
        <button type="button" class="preset" data-fg="#aaaaaa" data-bg="#ffffff">Pale gray on white</button>
        <button type="button" class="preset" data-fg="#ffffff" data-bg="#b3261e">White on red</button>
      </p>
    </section>

    <section aria-labelledby="h-result">
      <h2 id="h-result">Result</h2>
      <p class="big">Contrast ratio: <output id="ratio" for="fg-text bg-text">17.40:1</output></p>
      <table>
        <caption>WCAG 2 levels</caption>
        <thead>
          <tr><th scope="col">Level</th><th scope="col">Needs</th><th scope="col">Result</th></tr>
        </thead>
        <tbody>
          <tr><th scope="row">AA, normal text</th><td>4.5 to 1</td><td data-test="4.5">Pass</td></tr>
          <tr><th scope="row">AA, large text and interface parts</th><td>3 to 1</td><td data-test="3">Pass</td></tr>
          <tr><th scope="row">AAA, normal text</th><td>7 to 1</td><td data-test="7">Pass</td></tr>
        </tbody>
      </table>
      <p>The result says Pass or Fail in words, never by color alone.</p>
    </section>

    <section aria-labelledby="h-preview">
      <h2 id="h-preview">Preview</h2>
      <p id="preview" class="preview">The quick brown fox jumps over the lazy dog.</p>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #1a237e; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #1a237e; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

.pair { display: flex; flex-wrap: wrap; gap: 1.5rem; }
.field { display: grid; grid-template-columns: 1fr auto; gap: 0.25rem 0.5rem; align-items: center; }
.field label { grid-column: 1 / -1; font-weight: 600; }
input[type="text"] { font: inherit; width: 9rem; padding: 0.4rem 0.6rem; border: 2px solid #4a5560; border-radius: 6px; }
input[aria-invalid="true"] { border-color: #b3261e; }
input[type="color"] { width: 2.75rem; height: 2.5rem; padding: 0.1rem; border: 2px solid #4a5560; border-radius: 6px; background-color: #ffffff; }

.error { color: #b3261e; font-weight: 600; min-height: 1.5rem; }
.preset { font: inherit; padding: 0.3rem 0.75rem; margin: 0 0.25rem 0.25rem 0; background-color: #ffffff; color: #1a237e; border: 2px solid #1a237e; border-radius: 999px; cursor: pointer; }
.big { font-size: 1.25rem; font-weight: 600; }
output { font-variant-numeric: tabular-nums; }

table { border-collapse: collapse; width: 100%; }
caption { text-align: left; font-weight: 600; padding-bottom: 0.25rem; }
th, td { border: 1px solid #c4ccd4; padding: 0.4rem 0.6rem; text-align: left; }

/* The colors of the preview come from the script. The size is set here. */
.preview { margin: 0; padding: 1rem; border: 1px solid #c4ccd4; border-radius: 8px; font-size: 1.1rem; }
```

## Exercise 2: A dark starting pair

File: [`ex02.html`](ex02.html) and [`ex02.css`](ex02.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Contrast Checker</title>
  <link rel="stylesheet" href="style.css">
  <script src="../contrast.js" defer></script>
</head>
<body>
  <header>
    <h1>Contrast Checker</h1>
  </header>
  <main>
    <p>Enter a text color and a background color. The page works out the contrast ratio and says which WCAG levels it meets.</p>

    <section aria-labelledby="h-colors">
      <h2 id="h-colors">Colors</h2>
      <div class="pair">
        <div class="field">
          <label for="fg-text">Text color</label>
          <input type="text" id="fg-text" value="#f1f5f9" autocomplete="off" spellcheck="false" aria-describedby="error">
          <input type="color" id="fg-pick" value="#f1f5f9" aria-label="Text color picker">
        </div>
        <div class="field">
          <label for="bg-text">Background color</label>
          <input type="text" id="bg-text" value="#0f172a" autocomplete="off" spellcheck="false" aria-describedby="error">
          <input type="color" id="bg-pick" value="#0f172a" aria-label="Background color picker">
        </div>
      </div>
      <p id="error" class="error" role="alert"></p>
      <p class="presets">
        Try:
        <button type="button" class="preset" data-fg="#767676" data-bg="#ffffff">Gray on white</button>
        <button type="button" class="preset" data-fg="#ffffff" data-bg="#0b4f9c">White on blue</button>
        <button type="button" class="preset" data-fg="#aaaaaa" data-bg="#ffffff">Pale gray on white</button>
      </p>
    </section>

    <section aria-labelledby="h-result">
      <h2 id="h-result">Result</h2>
      <p class="big">Contrast ratio: <output id="ratio" for="fg-text bg-text">16.30:1</output></p>
      <table>
        <caption>WCAG 2 levels</caption>
        <thead>
          <tr><th scope="col">Level</th><th scope="col">Needs</th><th scope="col">Result</th></tr>
        </thead>
        <tbody>
          <tr><th scope="row">AA, normal text</th><td>4.5 to 1</td><td data-test="4.5">Pass</td></tr>
          <tr><th scope="row">AA, large text and interface parts</th><td>3 to 1</td><td data-test="3">Pass</td></tr>
          <tr><th scope="row">AAA, normal text</th><td>7 to 1</td><td data-test="7">Pass</td></tr>
        </tbody>
      </table>
      <p>The result says Pass or Fail in words, never by color alone.</p>
    </section>

    <section aria-labelledby="h-preview">
      <h2 id="h-preview">Preview</h2>
      <p id="preview" class="preview">The quick brown fox jumps over the lazy dog.</p>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #1a237e; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #1a237e; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

.pair { display: flex; flex-wrap: wrap; gap: 1.5rem; }
.field { display: grid; grid-template-columns: 1fr auto; gap: 0.25rem 0.5rem; align-items: center; }
.field label { grid-column: 1 / -1; font-weight: 600; }
input[type="text"] { font: inherit; width: 9rem; padding: 0.4rem 0.6rem; border: 2px solid #4a5560; border-radius: 6px; }
input[aria-invalid="true"] { border-color: #b3261e; }
input[type="color"] { width: 2.75rem; height: 2.5rem; padding: 0.1rem; border: 2px solid #4a5560; border-radius: 6px; background-color: #ffffff; }

.error { color: #b3261e; font-weight: 600; min-height: 1.5rem; }
.preset { font: inherit; padding: 0.3rem 0.75rem; margin: 0 0.25rem 0.25rem 0; background-color: #ffffff; color: #1a237e; border: 2px solid #1a237e; border-radius: 999px; cursor: pointer; }
.big { font-size: 1.25rem; font-weight: 600; }
output { font-variant-numeric: tabular-nums; }

table { border-collapse: collapse; width: 100%; }
caption { text-align: left; font-weight: 600; padding-bottom: 0.25rem; }
th, td { border: 1px solid #c4ccd4; padding: 0.4rem 0.6rem; text-align: left; }

/* The colors of the preview come from the script. The size is set here. */
.preview { margin: 0; padding: 1rem; border: 1px solid #c4ccd4; border-radius: 8px; font-size: 1.1rem; }
```

## Exercise 3: Large bold preview

File: [`ex03.html`](ex03.html) and [`ex03.css`](ex03.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Contrast Checker</title>
  <link rel="stylesheet" href="style.css">
  <script src="../contrast.js" defer></script>
</head>
<body>
  <header>
    <h1>Contrast Checker</h1>
  </header>
  <main>
    <p>Enter a text color and a background color. The page works out the contrast ratio and says which WCAG levels it meets.</p>

    <section aria-labelledby="h-colors">
      <h2 id="h-colors">Colors</h2>
      <div class="pair">
        <div class="field">
          <label for="fg-text">Text color</label>
          <input type="text" id="fg-text" value="#1a1a1a" autocomplete="off" spellcheck="false" aria-describedby="error">
          <input type="color" id="fg-pick" value="#1a1a1a" aria-label="Text color picker">
        </div>
        <div class="field">
          <label for="bg-text">Background color</label>
          <input type="text" id="bg-text" value="#ffffff" autocomplete="off" spellcheck="false" aria-describedby="error">
          <input type="color" id="bg-pick" value="#ffffff" aria-label="Background color picker">
        </div>
      </div>
      <p id="error" class="error" role="alert"></p>
      <p class="presets">
        Try:
        <button type="button" class="preset" data-fg="#767676" data-bg="#ffffff">Gray on white</button>
        <button type="button" class="preset" data-fg="#ffffff" data-bg="#0b4f9c">White on blue</button>
        <button type="button" class="preset" data-fg="#aaaaaa" data-bg="#ffffff">Pale gray on white</button>
      </p>
    </section>

    <section aria-labelledby="h-result">
      <h2 id="h-result">Result</h2>
      <p class="big">Contrast ratio: <output id="ratio" for="fg-text bg-text">17.40:1</output></p>
      <table>
        <caption>WCAG 2 levels</caption>
        <thead>
          <tr><th scope="col">Level</th><th scope="col">Needs</th><th scope="col">Result</th></tr>
        </thead>
        <tbody>
          <tr><th scope="row">AA, normal text</th><td>4.5 to 1</td><td data-test="4.5">Pass</td></tr>
          <tr><th scope="row">AA, large text and interface parts</th><td>3 to 1</td><td data-test="3">Pass</td></tr>
          <tr><th scope="row">AAA, normal text</th><td>7 to 1</td><td data-test="7">Pass</td></tr>
        </tbody>
      </table>
      <p>The result says Pass or Fail in words, never by color alone.</p>
    </section>

    <section aria-labelledby="h-preview">
      <h2 id="h-preview">Preview</h2>
      <p id="preview" class="preview">The quick brown fox jumps over the lazy dog.</p>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #1a237e; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #1a237e; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

.pair { display: flex; flex-wrap: wrap; gap: 1.5rem; }
.field { display: grid; grid-template-columns: 1fr auto; gap: 0.25rem 0.5rem; align-items: center; }
.field label { grid-column: 1 / -1; font-weight: 600; }
input[type="text"] { font: inherit; width: 9rem; padding: 0.4rem 0.6rem; border: 2px solid #4a5560; border-radius: 6px; }
input[aria-invalid="true"] { border-color: #b3261e; }
input[type="color"] { width: 2.75rem; height: 2.5rem; padding: 0.1rem; border: 2px solid #4a5560; border-radius: 6px; background-color: #ffffff; }

.error { color: #b3261e; font-weight: 600; min-height: 1.5rem; }
.preset { font: inherit; padding: 0.3rem 0.75rem; margin: 0 0.25rem 0.25rem 0; background-color: #ffffff; color: #1a237e; border: 2px solid #1a237e; border-radius: 999px; cursor: pointer; }
.big { font-size: 1.25rem; font-weight: 600; }
output { font-variant-numeric: tabular-nums; }

table { border-collapse: collapse; width: 100%; }
caption { text-align: left; font-weight: 600; padding-bottom: 0.25rem; }
th, td { border: 1px solid #c4ccd4; padding: 0.4rem 0.6rem; text-align: left; }

/* The colors of the preview come from the script. The size is set here. */
.preview { margin: 0; padding: 1rem; border: 1px solid #c4ccd4; border-radius: 8px; font-size: 24px; font-weight: 700; }
```

