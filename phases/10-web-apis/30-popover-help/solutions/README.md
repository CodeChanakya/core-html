# Solutions · Project 30 · Popover Help

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 2: A third bubble

File: [`ex02.html`](ex02.html) and [`ex02.css`](ex02.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Popover Help</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Popover Help</h1>
  </header>
  <main>
    <p>Help bubbles with no JavaScript. The browser opens them, closes them, handles Escape and returns focus.</p>

    <section aria-labelledby="h-auto">
      <h2 id="h-auto">Help bubbles</h2>
      <p>These close on Escape, or when you click anywhere else. Opening one closes the other.</p>
      <p>
        <button type="button" class="btn" id="b-html" popovertarget="tip-html">What is HTML?</button>
      </p>
      <div id="tip-html" popover>
        <h3>HTML</h3>
        <p>The language that gives a web page its structure: headings, paragraphs, links, images and forms.</p>
      </div>
      <p>
        <button type="button" class="btn" id="b-css" popovertarget="tip-css">What is CSS?</button>
      </p>
      <div id="tip-css" popover>
        <h3>CSS</h3>
        <p>The language that says how that structure looks: colors, sizes, spacing and layout.</p>
      </div>
      <p>
        <button type="button" class="btn" id="b-browser" popovertarget="tip-browser">What is a browser?</button>
      </p>
      <div id="tip-browser" popover>
        <h3>a browser</h3>
        <p>The program that reads a page and shows it: Chrome, Firefox, Safari and Edge are all browsers.</p>
      </div>
    </section>

    <section aria-labelledby="h-manual">
      <h2 id="h-manual">A notice that stays</h2>
      <p>This one stays open until you close it, even if you click elsewhere.</p>
      <p>
        <button type="button" class="btn" id="b-notice" popovertarget="notice">Show notice</button>
      </p>
      <div id="notice" popover="manual">
        <h3>New in this version</h3>
        <p>Every project now has a Fix It exercise.</p>
        <button type="button" class="btn" id="b-close" popovertarget="notice" popovertargetaction="hide">Close</button>
      </div>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #6a1b9a; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #6a1b9a; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

.btn { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: #6a1b9a; color: #ffffff; border: 0; border-radius: 8px; cursor: pointer; }

/* A popover is hidden until it is open. When open it sits in the top layer, above everything else. */
[popover] { max-width: 20rem; padding: 1rem 1.25rem; color: #1a1a1a; background-color: #ffffff; border: 2px solid #6a1b9a; border-radius: 12px; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25); }
[popover] h3 { margin: 0 0 0.25rem; color: #6a1b9a; }
[popover] p { margin: 0 0 0.5rem; }
[popover]:popover-open { animation: pop 150ms ease-out; }
#notice::backdrop { background-color: rgba(0, 0, 0, 0.2); }

@keyframes pop { from { opacity: 0; transform: scale(0.96); } to { opacity: 1; transform: scale(1); } }
@media (prefers-reduced-motion: reduce) { [popover]:popover-open { animation: none; } }
```

## Exercise 3: Square, green bubbles

File: [`ex03.html`](ex03.html) and [`ex03.css`](ex03.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Popover Help</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Popover Help</h1>
  </header>
  <main>
    <p>Help bubbles with no JavaScript. The browser opens them, closes them, handles Escape and returns focus.</p>

    <section aria-labelledby="h-auto">
      <h2 id="h-auto">Help bubbles</h2>
      <p>These close on Escape, or when you click anywhere else. Opening one closes the other.</p>
      <p>
        <button type="button" class="btn" id="b-html" popovertarget="tip-html">What is HTML?</button>
      </p>
      <div id="tip-html" popover>
        <h3>HTML</h3>
        <p>The language that gives a web page its structure: headings, paragraphs, links, images and forms.</p>
      </div>
      <p>
        <button type="button" class="btn" id="b-css" popovertarget="tip-css">What is CSS?</button>
      </p>
      <div id="tip-css" popover>
        <h3>CSS</h3>
        <p>The language that says how that structure looks: colors, sizes, spacing and layout.</p>
      </div>
    </section>

    <section aria-labelledby="h-manual">
      <h2 id="h-manual">A notice that stays</h2>
      <p>This one stays open until you close it, even if you click elsewhere.</p>
      <p>
        <button type="button" class="btn" id="b-notice" popovertarget="notice">Show notice</button>
      </p>
      <div id="notice" popover="manual">
        <h3>New in this version</h3>
        <p>Every project now has a Fix It exercise.</p>
        <button type="button" class="btn" id="b-close" popovertarget="notice" popovertargetaction="hide">Close</button>
      </div>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #6a1b9a; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #6a1b9a; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

.btn { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: #6a1b9a; color: #ffffff; border: 0; border-radius: 8px; cursor: pointer; }

/* A popover is hidden until it is open. When open it sits in the top layer, above everything else. */
[popover] { max-width: 20rem; padding: 1rem 1.25rem; color: #1a1a1a; background-color: #ffffff; border: 3px solid #2e7d32; border-radius: 2px; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25); }
[popover] h3 { margin: 0 0 0.25rem; color: #6a1b9a; }
[popover] p { margin: 0 0 0.5rem; }
[popover]:popover-open { animation: pop 150ms ease-out; }
#notice::backdrop { background-color: rgba(0, 0, 0, 0.2); }

@keyframes pop { from { opacity: 0; transform: scale(0.96); } to { opacity: 1; transform: scale(1); } }
@media (prefers-reduced-motion: reduce) { [popover]:popover-open { animation: none; } }
```

## Exercise 4: A manual first bubble

File: [`ex04.html`](ex04.html) and [`ex04.css`](ex04.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Popover Help</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Popover Help</h1>
  </header>
  <main>
    <p>Help bubbles with no JavaScript. The browser opens them, closes them, handles Escape and returns focus.</p>

    <section aria-labelledby="h-auto">
      <h2 id="h-auto">Help bubbles</h2>
      <p>These close on Escape, or when you click anywhere else. Opening one closes the other.</p>
      <p>
        <button type="button" class="btn" id="b-html" popovertarget="tip-html">What is HTML?</button>
      </p>
      <div id="tip-html" popover="manual">
        <h3>HTML</h3>
        <p>The language that gives a web page its structure: headings, paragraphs, links, images and forms.</p>
        <button type="button" class="btn" popovertarget="tip-html" popovertargetaction="hide">Close</button>
      </div>
      <p>
        <button type="button" class="btn" id="b-css" popovertarget="tip-css">What is CSS?</button>
      </p>
      <div id="tip-css" popover>
        <h3>CSS</h3>
        <p>The language that says how that structure looks: colors, sizes, spacing and layout.</p>
      </div>
    </section>

    <section aria-labelledby="h-manual">
      <h2 id="h-manual">A notice that stays</h2>
      <p>This one stays open until you close it, even if you click elsewhere.</p>
      <p>
        <button type="button" class="btn" id="b-notice" popovertarget="notice">Show notice</button>
      </p>
      <div id="notice" popover="manual">
        <h3>New in this version</h3>
        <p>Every project now has a Fix It exercise.</p>
        <button type="button" class="btn" id="b-close" popovertarget="notice" popovertargetaction="hide">Close</button>
      </div>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #6a1b9a; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #6a1b9a; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

.btn { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: #6a1b9a; color: #ffffff; border: 0; border-radius: 8px; cursor: pointer; }

/* A popover is hidden until it is open. When open it sits in the top layer, above everything else. */
[popover] { max-width: 20rem; padding: 1rem 1.25rem; color: #1a1a1a; background-color: #ffffff; border: 2px solid #6a1b9a; border-radius: 12px; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25); }
[popover] h3 { margin: 0 0 0.25rem; color: #6a1b9a; }
[popover] p { margin: 0 0 0.5rem; }
[popover]:popover-open { animation: pop 150ms ease-out; }
#notice::backdrop { background-color: rgba(0, 0, 0, 0.2); }

@keyframes pop { from { opacity: 0; transform: scale(0.96); } to { opacity: 1; transform: scale(1); } }
@media (prefers-reduced-motion: reduce) { [popover]:popover-open { animation: none; } }
```

