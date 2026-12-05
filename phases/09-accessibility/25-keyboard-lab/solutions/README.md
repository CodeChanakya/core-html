# Solutions · Project 25 · Keyboard Lab

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 3: A second skip link

File: [`ex03.html`](ex03.html) and [`ex03.css`](ex03.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Keyboard Lab</title>
  <link rel="stylesheet" href="style.css">
  <script src="../keyboard.js" defer></script>
</head>
<body>
  <a class="skip" href="#main">Skip to main content</a>
  <a class="skip skip-2" href="#tools">Skip to focus tools</a>
  <header>
    <h1>Keyboard Lab</h1>
    <nav aria-label="Main">
      <ul>
        <li><a href="#order">Tab order</a></li>
        <li><a href="#tools">Focus tools</a></li>
      </ul>
    </nav>
  </header>

  <main id="main">
    <p>Put your mouse aside. Press Tab to move forward, Shift and Tab to move back, Enter or Space to press a button.</p>

    <section id="order" aria-labelledby="h-order">
      <h2 id="h-order">Tab order</h2>
      <p>Tab follows the order of the HTML, not the picture on screen. A button, a link and a field are all reachable by default.</p>
      <p class="row">
        <button type="button" class="btn" id="btn-a">Button A</button>
        <a href="#order" id="link-b">Link B</a>
        <input type="text" id="field-c" name="c" aria-label="Field C">
      </p>
      <section class="scroller" tabindex="0" aria-label="Scrollable notes">
        <p>This box scrolls. Because it can scroll, it must be focusable, or a keyboard user could never read the lower lines. tabindex="0" puts it in the Tab order, and the arrow keys then scroll it.</p>
        <p>Line two of the notes.</p>
        <p>Line three of the notes.</p>
        <p>Line four of the notes.</p>
        <p>Line five of the notes.</p>
      </section>
    </section>

    <section id="tools" aria-labelledby="h-tools">
      <h2 id="h-tools">Focus tools</h2>
      <div class="disclosure">
        <button type="button" class="btn" id="open-help" data-toggle="help" aria-expanded="false" aria-controls="help">Open help</button>
        <div id="help" class="panel" hidden>
          <p>Press Escape to close this panel. Focus goes back to the button that opened it.</p>
        </div>
      </div>
      <p><button type="button" class="btn" id="jump" data-focus="results-title">Jump to results</button></p>
    </section>

    <section aria-labelledby="results-title">
      <h2 id="results-title" tabindex="-1">Results</h2>
      <p>After you press Jump, keyboard focus moves here, so the next Tab starts from this point.</p>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }

/* The skip link waits off screen and appears when it has focus. */
.skip { position: absolute; left: 0.5rem; top: -4rem; padding: 0.5rem 1rem; background-color: #ffffff; color: #1a1a1a; border: 2px solid #1a1a1a; border-radius: 8px; z-index: 10; }
.skip:focus { top: 0.5rem; }
.skip-2 { left: 14rem; }

header { padding: 1rem; background-color: #4a148c; color: #ffffff; }
header h1 { margin: 0 0 0.5rem; }
nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }
nav a { color: #ffffff; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #4a148c; }
a { color: #0b4f9c; }

/* Never remove the focus outline without putting a better one in its place. */
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
header :focus-visible { outline-color: #ffffff; }

.row { display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; }
.btn { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: #4a148c; color: #ffffff; border: 0; border-radius: 8px; cursor: pointer; }
input { font: inherit; padding: 0.4rem 0.6rem; border: 2px solid #4a5560; border-radius: 6px; }
.scroller { height: 5rem; overflow: auto; border: 2px solid #4a5560; border-radius: 8px; padding: 0.5rem 1rem; }
.panel { margin-top: 0.5rem; padding: 0.5rem 1rem; background-color: #f3eaf9; border-radius: 8px; }
[hidden] { display: none; }
```

## Exercise 4: A second panel

File: [`ex04.html`](ex04.html) and [`ex04.css`](ex04.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Keyboard Lab</title>
  <link rel="stylesheet" href="style.css">
  <script src="../keyboard.js" defer></script>
</head>
<body>
  <a class="skip" href="#main">Skip to main content</a>
  <header>
    <h1>Keyboard Lab</h1>
    <nav aria-label="Main">
      <ul>
        <li><a href="#order">Tab order</a></li>
        <li><a href="#tools">Focus tools</a></li>
      </ul>
    </nav>
  </header>

  <main id="main">
    <p>Put your mouse aside. Press Tab to move forward, Shift and Tab to move back, Enter or Space to press a button.</p>

    <section id="order" aria-labelledby="h-order">
      <h2 id="h-order">Tab order</h2>
      <p>Tab follows the order of the HTML, not the picture on screen. A button, a link and a field are all reachable by default.</p>
      <p class="row">
        <button type="button" class="btn" id="btn-a">Button A</button>
        <a href="#order" id="link-b">Link B</a>
        <input type="text" id="field-c" name="c" aria-label="Field C">
      </p>
      <section class="scroller" tabindex="0" aria-label="Scrollable notes">
        <p>This box scrolls. Because it can scroll, it must be focusable, or a keyboard user could never read the lower lines. tabindex="0" puts it in the Tab order, and the arrow keys then scroll it.</p>
        <p>Line two of the notes.</p>
        <p>Line three of the notes.</p>
        <p>Line four of the notes.</p>
        <p>Line five of the notes.</p>
      </section>
    </section>

    <section id="tools" aria-labelledby="h-tools">
      <h2 id="h-tools">Focus tools</h2>
      <div class="disclosure">
        <button type="button" class="btn" id="open-help" data-toggle="help" aria-expanded="false" aria-controls="help">Open help</button>
        <div id="help" class="panel" hidden>
          <p>Press Escape to close this panel. Focus goes back to the button that opened it.</p>
        </div>
      </div>
      <div class="disclosure">
        <button type="button" class="btn" id="open-tips" data-toggle="tips" aria-expanded="false" aria-controls="tips">Open tips</button>
        <div id="tips" class="panel" hidden>
          <p>Tip: Shift and Tab go back.</p>
        </div>
      </div>
      <p><button type="button" class="btn" id="jump" data-focus="results-title">Jump to results</button></p>
    </section>

    <section aria-labelledby="results-title">
      <h2 id="results-title" tabindex="-1">Results</h2>
      <p>After you press Jump, keyboard focus moves here, so the next Tab starts from this point.</p>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }

/* The skip link waits off screen and appears when it has focus. */
.skip { position: absolute; left: 0.5rem; top: -4rem; padding: 0.5rem 1rem; background-color: #ffffff; color: #1a1a1a; border: 2px solid #1a1a1a; border-radius: 8px; z-index: 10; }
.skip:focus { top: 0.5rem; }

header { padding: 1rem; background-color: #4a148c; color: #ffffff; }
header h1 { margin: 0 0 0.5rem; }
nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }
nav a { color: #ffffff; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #4a148c; }
a { color: #0b4f9c; }

/* Never remove the focus outline without putting a better one in its place. */
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
header :focus-visible { outline-color: #ffffff; }

.row { display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; }
.btn { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: #4a148c; color: #ffffff; border: 0; border-radius: 8px; cursor: pointer; }
input { font: inherit; padding: 0.4rem 0.6rem; border: 2px solid #4a5560; border-radius: 6px; }
.scroller { height: 5rem; overflow: auto; border: 2px solid #4a5560; border-radius: 8px; padding: 0.5rem 1rem; }
.panel { margin-top: 0.5rem; padding: 0.5rem 1rem; background-color: #f3eaf9; border-radius: 8px; }
[hidden] { display: none; }
```

## Exercise 5: A stronger ring in the header

File: [`ex05.html`](ex05.html) and [`ex05.css`](ex05.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Keyboard Lab</title>
  <link rel="stylesheet" href="style.css">
  <script src="../keyboard.js" defer></script>
</head>
<body>
  <a class="skip" href="#main">Skip to main content</a>
  <header>
    <h1>Keyboard Lab</h1>
    <nav aria-label="Main">
      <ul>
        <li><a href="#order">Tab order</a></li>
        <li><a href="#tools">Focus tools</a></li>
      </ul>
    </nav>
  </header>

  <main id="main">
    <p>Put your mouse aside. Press Tab to move forward, Shift and Tab to move back, Enter or Space to press a button.</p>

    <section id="order" aria-labelledby="h-order">
      <h2 id="h-order">Tab order</h2>
      <p>Tab follows the order of the HTML, not the picture on screen. A button, a link and a field are all reachable by default.</p>
      <p class="row">
        <button type="button" class="btn" id="btn-a">Button A</button>
        <a href="#order" id="link-b">Link B</a>
        <input type="text" id="field-c" name="c" aria-label="Field C">
      </p>
      <section class="scroller" tabindex="0" aria-label="Scrollable notes">
        <p>This box scrolls. Because it can scroll, it must be focusable, or a keyboard user could never read the lower lines. tabindex="0" puts it in the Tab order, and the arrow keys then scroll it.</p>
        <p>Line two of the notes.</p>
        <p>Line three of the notes.</p>
        <p>Line four of the notes.</p>
        <p>Line five of the notes.</p>
      </section>
    </section>

    <section id="tools" aria-labelledby="h-tools">
      <h2 id="h-tools">Focus tools</h2>
      <div class="disclosure">
        <button type="button" class="btn" id="open-help" data-toggle="help" aria-expanded="false" aria-controls="help">Open help</button>
        <div id="help" class="panel" hidden>
          <p>Press Escape to close this panel. Focus goes back to the button that opened it.</p>
        </div>
      </div>
      <p><button type="button" class="btn" id="jump" data-focus="results-title">Jump to results</button></p>
    </section>

    <section aria-labelledby="results-title">
      <h2 id="results-title" tabindex="-1">Results</h2>
      <p>After you press Jump, keyboard focus moves here, so the next Tab starts from this point.</p>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }

/* The skip link waits off screen and appears when it has focus. */
.skip { position: absolute; left: 0.5rem; top: -4rem; padding: 0.5rem 1rem; background-color: #ffffff; color: #1a1a1a; border: 2px solid #1a1a1a; border-radius: 8px; z-index: 10; }
.skip:focus { top: 0.5rem; }

header { padding: 1rem; background-color: #4a148c; color: #ffffff; }
header h1 { margin: 0 0 0.5rem; }
nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }
nav a { color: #ffffff; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #4a148c; }
a { color: #0b4f9c; }

/* Never remove the focus outline without putting a better one in its place. */
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
header :focus-visible { outline: 4px solid #ffd54f; outline-offset: 3px; }

.row { display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; }
.btn { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: #4a148c; color: #ffffff; border: 0; border-radius: 8px; cursor: pointer; }
input { font: inherit; padding: 0.4rem 0.6rem; border: 2px solid #4a5560; border-radius: 6px; }
.scroller { height: 5rem; overflow: auto; border: 2px solid #4a5560; border-radius: 8px; padding: 0.5rem 1rem; }
.panel { margin-top: 0.5rem; padding: 0.5rem 1rem; background-color: #f3eaf9; border-radius: 8px; }
[hidden] { display: none; }
```

