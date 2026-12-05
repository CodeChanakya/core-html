# Solutions · Project 35 · Encoding Lab

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 3: Different count colour

File: [`ex03.html`](ex03.html) and [`ex03.css`](ex03.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Encoding Lab</title>
  <link rel="stylesheet" href="style.css">
  <script src="../encoding.js" defer></script>
</head>
<body>
  <header>
    <h1>Encoding Lab</h1>
  </header>
  <main>
    <p>Every page is bytes on the wire. This page is saved as UTF-8, and its first line in the head says so. Type anything below and see the same text counted four ways.</p>

    <p>
      <label for="text">Your text</label>
      <input type="text" id="text" value="Hello" autocomplete="off">
    </p>

    <section aria-labelledby="h-count">
      <h2 id="h-count">Four ways to count</h2>
      <dl class="counts">
        <div><dt>UTF-8 bytes</dt><dd id="n-bytes"></dd></div>
        <div><dt>Code points</dt><dd id="n-points"></dd></div>
        <div><dt>UTF-16 units</dt><dd id="n-units"></dd></div>
        <div><dt>Graphemes (what you see)</dt><dd id="n-graphemes"></dd></div>
      </dl>
    </section>

    <section aria-labelledby="h-view">
      <h2 id="h-view">Under the surface</h2>
      <dl class="views">
        <dt>Bytes in hex</dt>
        <dd><code id="hex"></code></dd>
        <dt>Code points</dt>
        <dd><code id="points"></code></dd>
        <dt>Safe to put in HTML</dt>
        <dd><code id="escaped"></code></dd>
        <dt>Read with the wrong table</dt>
        <dd><code id="mojibake"></code></dd>
      </dl>
    </section>

    <section aria-labelledby="h-dir">
      <h2 id="h-dir">Direction</h2>
      <p>Some languages run right to left. The dir attribute tells the browser, and lang tells a screen reader how to pronounce it.</p>
      <p id="rtl" dir="rtl" lang="ar">مرحبا بالعالم</p>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #4527a0; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 44rem; margin: 0 auto; padding: 1rem; }
h2 { color: #4527a0; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

label { display: block; font-weight: 600; margin-bottom: 0.25rem; }
input { width: 100%; font: inherit; font-size: 1.25rem; padding: 0.5rem 0.6rem; border: 2px solid #4a5560; border-radius: 6px; }

.counts { display: grid; grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr)); gap: 0.5rem; margin: 0; }
.counts div { background-color: #f3effa; border-radius: 8px; padding: 0.5rem 0.75rem; }
.counts dt { font-size: 0.85rem; }
.counts dd { margin: 0; font-size: 1.75rem; font-weight: 700; color: #00695c; }
.views dt { font-weight: 600; margin-top: 0.75rem; }
.views dd { margin: 0.25rem 0 0; }
code { display: block; padding: 0.4rem 0.6rem; background-color: #f5f7f8; border-radius: 4px; overflow-wrap: anywhere; min-height: 2rem; }
#rtl { font-size: 1.5rem; }
```

## Exercise 4: Escape the apostrophe

File: [`ex04.html`](ex04.html) and [`ex04.css`](ex04.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Encoding Lab</title>
  <link rel="stylesheet" href="style.css">
  <script src="../encoding.js" defer></script>
</head>
<body>
  <header>
    <h1>Encoding Lab</h1>
  </header>
  <main>
    <p>Every page is bytes on the wire. This page is saved as UTF-8, and its first line in the head says so. Type anything below and see the same text counted four ways.</p>

    <p>
      <label for="text">Your text</label>
      <input type="text" id="text" value="Hello" autocomplete="off">
    </p>

    <section aria-labelledby="h-count">
      <h2 id="h-count">Four ways to count</h2>
      <dl class="counts">
        <div><dt>UTF-8 bytes</dt><dd id="n-bytes"></dd></div>
        <div><dt>Code points</dt><dd id="n-points"></dd></div>
        <div><dt>UTF-16 units</dt><dd id="n-units"></dd></div>
        <div><dt>Graphemes (what you see)</dt><dd id="n-graphemes"></dd></div>
      </dl>
    </section>

    <section aria-labelledby="h-view">
      <h2 id="h-view">Under the surface</h2>
      <dl class="views">
        <dt>Bytes in hex</dt>
        <dd><code id="hex"></code></dd>
        <dt>Code points</dt>
        <dd><code id="points"></code></dd>
        <dt>Safe to put in HTML</dt>
        <dd><code id="escaped"></code></dd>
        <dt>Read with the wrong table</dt>
        <dd><code id="mojibake"></code></dd>
      </dl>
    </section>

    <section aria-labelledby="h-dir">
      <h2 id="h-dir">Direction</h2>
      <p>Some languages run right to left. The dir attribute tells the browser, and lang tells a screen reader how to pronounce it.</p>
      <p id="rtl" dir="rtl" lang="ar">مرحبا بالعالم</p>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #4527a0; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 44rem; margin: 0 auto; padding: 1rem; }
h2 { color: #4527a0; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

label { display: block; font-weight: 600; margin-bottom: 0.25rem; }
input { width: 100%; font: inherit; font-size: 1.25rem; padding: 0.5rem 0.6rem; border: 2px solid #4a5560; border-radius: 6px; }

.counts { display: grid; grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr)); gap: 0.5rem; margin: 0; }
.counts div { background-color: #f3effa; border-radius: 8px; padding: 0.5rem 0.75rem; }
.counts dt { font-size: 0.85rem; }
.counts dd { margin: 0; font-size: 1.75rem; font-weight: 700; color: #4527a0; }
.views dt { font-weight: 600; margin-top: 0.75rem; }
.views dd { margin: 0.25rem 0 0; }
code { display: block; padding: 0.4rem 0.6rem; background-color: #f5f7f8; border-radius: 4px; overflow-wrap: anywhere; min-height: 2rem; }
#rtl { font-size: 1.5rem; }
```

