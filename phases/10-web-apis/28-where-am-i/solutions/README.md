# Solutions · Project 28 · Where Am I

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 3: A different landmark

File: [`ex03.html`](ex03.html) and [`ex03.css`](ex03.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Where Am I</title>
  <link rel="stylesheet" href="style.css">
  <script src="../geo.js" defer></script>
</head>
<body>
  <header>
    <h1>Where Am I</h1>
  </header>
  <main>
    <p>Press the button to ask the browser for your position. The browser will ask your permission first, and you can say no. Nothing on this page is sent anywhere.</p>

    <p class="row">
      <button type="button" class="btn" id="find">Find me</button>
      <button type="button" class="btn" id="track">Start tracking</button>
      <button type="button" class="btn" id="stop" disabled>Stop</button>
    </p>

    <p id="status" role="status">Not asked yet.</p>

    <section id="result" aria-labelledby="h-result" hidden>
      <h2 id="h-result">Your position</h2>
      <dl>
        <dt>Latitude</dt><dd id="lat"></dd>
        <dt>Longitude</dt><dd id="lon"></dd>
        <dt>Accuracy</dt><dd id="acc"></dd>
        <dt>Distance</dt><dd id="distance"></dd>
        <dt>Updates</dt><dd id="updates">0</dd>
      </dl>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #00695c; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #00695c; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
[hidden] { display: none; }

.row { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.btn { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: #00695c; color: #ffffff; border: 0; border-radius: 8px; cursor: pointer; }
.btn:disabled { background-color: #c4ccd4; color: #3a444d; cursor: not-allowed; }

dl { display: grid; grid-template-columns: max-content 1fr; gap: 0.25rem 1rem; }
dt { font-weight: 600; }
dd { margin: 0; font-variant-numeric: tabular-nums; }
```

## Exercise 4: Accuracy in the right unit

File: [`ex04.html`](ex04.html) and [`ex04.css`](ex04.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Where Am I</title>
  <link rel="stylesheet" href="style.css">
  <script src="../geo.js" defer></script>
</head>
<body>
  <header>
    <h1>Where Am I</h1>
  </header>
  <main>
    <p>Press the button to ask the browser for your position. The browser will ask your permission first, and you can say no. Nothing on this page is sent anywhere.</p>

    <p class="row">
      <button type="button" class="btn" id="find">Find me</button>
      <button type="button" class="btn" id="track">Start tracking</button>
      <button type="button" class="btn" id="stop" disabled>Stop</button>
    </p>

    <p id="status" role="status">Not asked yet.</p>

    <section id="result" aria-labelledby="h-result" hidden>
      <h2 id="h-result">Your position</h2>
      <dl>
        <dt>Latitude</dt><dd id="lat"></dd>
        <dt>Longitude</dt><dd id="lon"></dd>
        <dt>Accuracy</dt><dd id="acc"></dd>
        <dt>Distance</dt><dd id="distance"></dd>
        <dt>Updates</dt><dd id="updates">0</dd>
      </dl>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #00695c; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #00695c; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
[hidden] { display: none; }

.row { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.btn { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: #00695c; color: #ffffff; border: 0; border-radius: 8px; cursor: pointer; }
.btn:disabled { background-color: #c4ccd4; color: #3a444d; cursor: not-allowed; }

dl { display: grid; grid-template-columns: max-content 1fr; gap: 0.25rem 1rem; }
dt { font-weight: 600; }
dd { margin: 0; font-variant-numeric: tabular-nums; }
```

