# Solutions · Project 32 · Worker Counter

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 3: Start at 10 million

File: [`ex03.html`](ex03.html) and [`ex03.css`](ex03.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Worker Counter</title>
  <link rel="stylesheet" href="style.css">
  <script src="../primes.js" defer></script>
  <script src="../counter.js" defer></script>
</head>
<body>
  <header>
    <h1>Worker Counter</h1>
  </header>
  <main>
    <p>Count the primes up to a limit, the slow way, two ways. While it runs, keep pressing Tap me and watch the heartbeat.</p>
    <p>A worker needs a web server: run <code>python3 -m http.server 8080</code> in the repository folder and open this page from <code>localhost:8080</code>.</p>

    <p>
      <label for="limit">Count the primes up to</label>
      <select id="limit" name="limit">
        <option value="1000000">1 million</option>
        <option value="10000000" selected>10 million</option>
        <option value="100000000">100 million</option>
      </select>
    </p>
    <p class="row">
      <button type="button" class="btn" id="run-worker">Count in a worker</button>
      <button type="button" class="btn warn" id="run-block">Count on the page</button>
      <button type="button" class="btn secondary" id="reset">Reset</button>
    </p>
    <p id="status" role="status">Ready.</p>
    <p class="big" id="result"></p>

    <section aria-labelledby="h-live">
      <h2 id="h-live">Is the page alive?</h2>
      <dl>
        <dt>Heartbeat ticks</dt><dd id="ticks">0</dd>
        <dt>Longest pause (ms)</dt><dd id="gap">0</dd>
        <dt>Taps</dt><dd id="taps">0</dd>
      </dl>
      <p><button type="button" class="btn" id="tap">Tap me</button></p>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #bf360c; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #bf360c; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

.row { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.btn { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: #bf360c; color: #ffffff; border: 2px solid #bf360c; border-radius: 8px; cursor: pointer; }
.btn.warn { background-color: #4a5560; border-color: #4a5560; }
.btn.secondary { background-color: #ffffff; color: #bf360c; }
select { font: inherit; padding: 0.3rem 0.5rem; }
.big { font-size: 1.25rem; font-weight: 600; min-height: 1.75rem; }
code { background-color: #eef1f4; padding: 0.1rem 0.3rem; border-radius: 4px; }
dl { display: grid; grid-template-columns: max-content 1fr; gap: 0.25rem 1rem; }
dt { font-weight: 600; }
dd { margin: 0; font-variant-numeric: tabular-nums; }
```

## Exercise 4: Show the time taken

File: [`ex04.html`](ex04.html) and [`ex04.css`](ex04.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Worker Counter</title>
  <link rel="stylesheet" href="style.css">
  <script src="../primes.js" defer></script>
  <script src="../counter.js" defer></script>
</head>
<body>
  <header>
    <h1>Worker Counter</h1>
  </header>
  <main>
    <p>Count the primes up to a limit, the slow way, two ways. While it runs, keep pressing Tap me and watch the heartbeat.</p>
    <p>A worker needs a web server: run <code>python3 -m http.server 8080</code> in the repository folder and open this page from <code>localhost:8080</code>.</p>

    <p>
      <label for="limit">Count the primes up to</label>
      <select id="limit" name="limit">
        <option value="1000000">1 million</option>
        <option value="10000000">10 million</option>
        <option value="100000000" selected>100 million</option>
      </select>
    </p>
    <p class="row">
      <button type="button" class="btn" id="run-worker">Count in a worker</button>
      <button type="button" class="btn warn" id="run-block">Count on the page</button>
      <button type="button" class="btn secondary" id="reset">Reset</button>
    </p>
    <p id="status" role="status">Ready.</p>
    <p class="big" id="result"></p>

    <section aria-labelledby="h-live">
      <h2 id="h-live">Is the page alive?</h2>
      <dl>
        <dt>Heartbeat ticks</dt><dd id="ticks">0</dd>
        <dt>Longest pause (ms)</dt><dd id="gap">0</dd>
        <dt>Taps</dt><dd id="taps">0</dd>
      </dl>
      <p><button type="button" class="btn" id="tap">Tap me</button></p>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #bf360c; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #bf360c; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

.row { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.btn { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: #bf360c; color: #ffffff; border: 2px solid #bf360c; border-radius: 8px; cursor: pointer; }
.btn.warn { background-color: #4a5560; border-color: #4a5560; }
.btn.secondary { background-color: #ffffff; color: #bf360c; }
select { font: inherit; padding: 0.3rem 0.5rem; }
.big { font-size: 1.25rem; font-weight: 600; min-height: 1.75rem; }
code { background-color: #eef1f4; padding: 0.1rem 0.3rem; border-radius: 4px; }
dl { display: grid; grid-template-columns: max-content 1fr; gap: 0.25rem 1rem; }
dt { font-weight: 600; }
dd { margin: 0; font-variant-numeric: tabular-nums; }
```

