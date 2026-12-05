# Solutions · Project 33 · Live Ticker

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 3: A bigger price

File: [`ex03.html`](ex03.html) and [`ex03.css`](ex03.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Live Ticker</title>
  <link rel="stylesheet" href="style.css">
  <script src="../ticker.js" defer></script>
</head>
<body>
  <header>
    <h1>Live Ticker</h1>
  </header>
  <main>
    <p>A server pushes a new price five times a second. Start it with <code>node server.mjs</code> in this folder, then open this page.</p>

    <p id="status" role="status">Connecting...</p>
    <p class="row">
      <button type="button" class="btn" id="pause">Pause</button>
      <button type="button" class="btn secondary" id="resume">Resume</button>
    </p>

    <section aria-labelledby="h-now">
      <h2 id="h-now">Now</h2>
      <dl>
        <dt>Price</dt><dd id="price">&ndash;</dd>
        <dt>Ticks received</dt><dd id="count">0</dd>
        <dt>Events missed</dt><dd id="missed">0</dd>
      </dl>
    </section>

    <div class="cols">
      <section aria-labelledby="h-log">
        <h2 id="h-log">Latest ticks</h2>
        <ol id="log"></ol>
      </section>
      <section aria-labelledby="h-notices">
        <h2 id="h-notices">Notices</h2>
        <ul id="notices"></ul>
      </section>
    </div>
    <p class="hint">The list is not a live region on purpose. A screen reader that announced five updates a second would be unusable. The status line announces only the changes that matter.</p>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #01579b; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #01579b; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

.row { display: flex; gap: 0.5rem; }
.btn { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: #01579b; color: #ffffff; border: 2px solid #01579b; border-radius: 8px; cursor: pointer; }
.btn.secondary { background-color: #ffffff; color: #01579b; }
code { background-color: #eef1f4; padding: 0.1rem 0.3rem; border-radius: 4px; }
dl { display: grid; grid-template-columns: max-content 1fr; gap: 0.25rem 1rem; }
dt { font-weight: 600; }
dd { margin: 0; font-variant-numeric: tabular-nums; }
.cols { display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 1rem; }
ol, ul { margin: 0; padding-left: 1.25rem; min-height: 6rem; }
.hint { color: #4a5560; font-size: 0.9rem; }
dd#price { font-size: 2rem; font-weight: 700; color: #01579b; }
```

## Exercise 5: The arrival time

File: [`ex05.html`](ex05.html) and [`ex05.css`](ex05.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Live Ticker</title>
  <link rel="stylesheet" href="style.css">
  <script src="../ticker.js" defer></script>
</head>
<body>
  <header>
    <h1>Live Ticker</h1>
  </header>
  <main>
    <p>A server pushes a new price five times a second. Start it with <code>node server.mjs</code> in this folder, then open this page.</p>

    <p id="status" role="status">Connecting...</p>
    <p class="row">
      <button type="button" class="btn" id="pause">Pause</button>
      <button type="button" class="btn secondary" id="resume">Resume</button>
    </p>

    <section aria-labelledby="h-now">
      <h2 id="h-now">Now</h2>
      <dl>
        <dt>Price</dt><dd id="price">&ndash;</dd>
        <dt>Ticks received</dt><dd id="count">0</dd>
        <dt>Events missed</dt><dd id="missed">0</dd>
      </dl>
    </section>

    <div class="cols">
      <section aria-labelledby="h-log">
        <h2 id="h-log">Latest ticks</h2>
        <ol id="log"></ol>
      </section>
      <section aria-labelledby="h-notices">
        <h2 id="h-notices">Notices</h2>
        <ul id="notices"></ul>
      </section>
    </div>
    <p class="hint">The list is not a live region on purpose. A screen reader that announced five updates a second would be unusable. The status line announces only the changes that matter.</p>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #01579b; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #01579b; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

.row { display: flex; gap: 0.5rem; }
.btn { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: #01579b; color: #ffffff; border: 2px solid #01579b; border-radius: 8px; cursor: pointer; }
.btn.secondary { background-color: #ffffff; color: #01579b; }
code { background-color: #eef1f4; padding: 0.1rem 0.3rem; border-radius: 4px; }
dl { display: grid; grid-template-columns: max-content 1fr; gap: 0.25rem 1rem; }
dt { font-weight: 600; }
dd { margin: 0; font-variant-numeric: tabular-nums; }
.cols { display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 1rem; }
ol, ul { margin: 0; padding-left: 1.25rem; min-height: 6rem; }
.hint { color: #4a5560; font-size: 0.9rem; }
```

