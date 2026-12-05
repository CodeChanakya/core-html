# 35 · Encoding Lab

**Phase 11 · Quality and finishing** &nbsp;|&nbsp; **Level:** Advanced &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: UTF-8, Entities, Code points, Graphemes, dir and lang &nbsp;|&nbsp; Course material: Topic 57

---

## The problem

A file is bytes. A page is text. Something has to turn one into the other, and when it goes wrong you get "Ã©" where "é" should be, or a question mark in a box. The something is the character encoding, and the one to use almost everywhere is UTF-8.

This page counts the same text four ways: UTF-8 bytes, code points, UTF-16 units and graphemes. A plain "e" is 1 in all four. "é" is 2 bytes. A woman technologist emoji is 1 thing to the eye, 3 code points, 5 units and 11 bytes. It also shows the text as hex, escaped for safe use in HTML, and read with the wrong table to produce mojibake.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-35.svg"><img alt="Flow of Project 35, Encoding Lab, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-35.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A letter sent in code: the writer and the reader must agree on the code book, or "é" arrives as "Ã©". |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Normalisation is the next layer: "é" can be one code point or an "e" plus an accent, and the two look the same but do not compare equal until normalize("NFC") makes them match. |

<details>
<summary>Text version of the flow</summary>

1. **Text typed in the box** (Input): Anything: letters, accents, emoji, a script that runs right to left. (`input`)
2. **Text becomes UTF-8 bytes** (Work): TextEncoder gives the bytes a file or a network would carry. (`TextEncoder`)
3. **The same text is counted four ways** (Work): Bytes, code points, UTF-16 units and graphemes. (`length, Intl.Segmenter`)
4. **Special characters are escaped** (Check): Characters that mean something in HTML become entities, so text stays text. (`escapeHtml`)
5. **Numbers and four views** (Result): Hex, code points, safe HTML and a wrong-table version showing mojibake. (`dd, code`)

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
  <title>Encoding Lab</title>
  <link rel="stylesheet" href="style.css">
  <script src="encoding.js" defer></script>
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

**style.css**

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

## What every part does

| Code | What it does |
|---|---|
| `<meta charset="utf-8">` | Tells the browser how to read the bytes of the page. It must be in the first 1024 bytes, so it goes first in the head. |
| `new TextEncoder().encode(text)` | Turns text into UTF-8 bytes. The length of the result is the byte count. |
| `[...text].length` | Spreading a string walks it code point by code point, so an emoji counts once. |
| `text.length` | Counts UTF-16 units, which is how JavaScript stores strings. An emoji outside the basic range takes two. |
| `Intl.Segmenter` | Splits text the way a reader sees it. A woman, a joiner and a laptop become one grapheme. |
| `padStart(4, "0")` | Pads to four digits, so U+E9 is written U+00E9. |
| `escapeHtml()` | Replaces & < > " with entities so user text can never become markup. The & must be first. |
| `TextDecoder("windows-1252")` | Reads bytes with the wrong table on purpose, to show what mojibake looks like. |
| `dir="rtl" lang="ar"` | dir sets the direction of the text. lang tells a screen reader which voice to use. |
| `<dl>, <dt>, <dd>` | A description list: a name and its value, a fit for label and number pairs. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 3 and 4 have solutions. Try them first.

## Next

Next: [36 Fast and Findable](../36-fast-and-findable/README.md) is about how fast a page loads and how well a search engine understands it.
