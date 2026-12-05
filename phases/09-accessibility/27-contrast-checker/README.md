# 27 · Contrast Checker

**Phase 09 · Accessibility** &nbsp;|&nbsp; **Level:** Advanced &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: WCAG contrast, Color choices, Not by color alone, Input validation &nbsp;|&nbsp; Course material: Topic 49

---

## The problem

Pale gray text on white looks refined to the person who chose it and unreadable to anyone with low vision, anyone outdoors in sunlight, and almost everybody on a dim phone. WCAG asks for a contrast ratio of at least 4.5 to 1 for normal text, 3 to 1 for large text, and 7 to 1 for the strictest level.

This page is a working contrast checker. You type or pick two colors; it works out the ratio with the WCAG formula and reports Pass or Fail for the three levels, in words and not by color alone. It also shows the pair in a live preview.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-27.svg"><img alt="Flow of Project 27, Contrast Checker, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-27.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A reading test at the optician: the same letters, in paler and paler ink, until the person reading them can no longer tell what they say. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | The ratio formula is the WCAG 2 one. It is a minimum and a poor judge of very dark or very thin text; WCAG 3 is moving to a different model called APCA. Use the numbers as a floor, not as proof that a design reads well. |

<details>
<summary>Text version of the flow</summary>

1. **Two colors come in** (Input): Typed as hex or picked with the browser picker. Both stay in step. (`input, color picker`)
2. **Parse and check** (Work): parseHex accepts #fff and #ffffff and returns nothing for bad input, which shows an error. (`parseHex`)
3. **Work out the ratio** (Work): Luminance of each color, then (lighter + 0.05) / (darker + 0.05). (`luminance, contrast`)
4. **Compare with the three levels** (Check): 4.5, 3 and 7 to 1, each filled by the same loop. (`data-test`)
5. **Words, numbers and a preview** (Result): Pass or Fail in text, the ratio to two decimals, and the pair shown on real text. (`output, preview`)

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
  <title>Contrast Checker</title>
  <link rel="stylesheet" href="style.css">
  <script src="contrast.js" defer></script>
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

**style.css**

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

## What every part does

| Code | What it does |
|---|---|
| `<label for="fg-text">` | Every text field has a visible label, and the color pickers have an aria-label because they have no room for one. |
| `<input type="color">` | The browser's own color picker, with its keyboard behaviour. Its value is always a lowercase #rrggbb string. |
| `aria-invalid and role="alert"` | A bad color marks the field invalid and an alert message is announced at once, without moving focus. |
| `parseHex()` | Accepts #fff and #ffffff, in any letter case, and returns null for everything else, so the page can show an error and not crash. |
| `luminance()` | Converts each color channel to its linear value, then weights green most, red next and blue least, because that is how bright they look to the eye. |
| `contrast()` | (lighter + 0.05) / (darker + 0.05). Black on white is 21 to 1; two identical colors give 1 to 1. |
| `data-test="4.5"` | Each result cell carries its threshold. One loop fills every cell, so adding a level means adding a row, not changing the code. |
| `<output for="fg-text bg-text">` | A result tied to the two inputs it was computed from. |
| `<table> with caption and th scope` | The three levels are a small data table, so they are marked up as one. |
| `Pass / Fail as text` | People who cannot tell red from green, or who use a screen reader, get the same answer as everybody else. |
| `preview.style.color` | Sets the sample text color from the script. The size, padding and border stay in the CSS. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 1, 2 and 3 have solutions. Try them first.

## Next

Next: Phase 10 starts the Web APIs. Project 28, Where Am I, asks the browser where the user is, and shows why that always needs permission.
