# 07 · Color Palette Board

**Phase 04 · Color and first styling** &nbsp;|&nbsp; **Level:** Beginner &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: Hex, rgb() and hsl(), Named colors, CSS rules, Selectors, Contrast &nbsp;|&nbsp; Course material: Topics 19 and 20

---

## The problem

Until now the browser has chosen how everything looks. This project is your first CSS: a style sheet of its own, a few rules, and the colors that carry most of a design.

The page shows the same blue and the same orange written three ways, hex, rgb() and hsl(), so you can see that the notation is a choice and the color is not. It also shows one hue in five lightness steps, which is the easiest way to see why hsl() is pleasant to design with, and why dark backgrounds need light text.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-07.svg"><img alt="Flow of Project 07, Color Palette Board, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-07.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A paint chart: the same color can be named by its recipe, hex or rgb, or by where it sits on the color wheel, and the label does not change the paint. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | The cascade decides between competing rules by origin, importance, specificity and then order. Inline styles have the highest specificity, which is why they are hard to override. |

<details>
<summary>Text version of the flow</summary>

1. **HTML links the style sheet** (Input): The link element in the head tells the browser to fetch style.css. (`link rel="stylesheet"`)
2. **Selectors pick elements** (Work): body, h1 and h2 pick by element name; .swatch picks every element with that class. (`selector`)
3. **Declarations set values** (Work): color and background-color take a hex, rgb(), hsl() or named color. (`property: value;`)
4. **The browser computes one color** (Check): All the ways of writing a color end as the same red, green and blue numbers. (`computed style`)
5. **A board of swatches** (Result): Three matching pairs, a five-step scale and a named color, all readable. (`browser window`)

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
  <title>Color Palette Board</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Color Palette Board</h1>
  <p>One color can be written in several ways. Each pair of swatches below is the same color, and the label says how it was written.</p>

  <h2>Blue, three ways</h2>
  <p class="swatch blue-hex">#0080FF (hex)</p>
  <p class="swatch blue-rgb">rgb(0, 128, 255)</p>
  <p class="swatch blue-hsl">hsl(210, 100%, 50%)</p>

  <h2>Orange, three ways</h2>
  <p class="swatch orange-hex">#FF8000 (hex)</p>
  <p class="swatch orange-rgb">rgb(255, 128, 0)</p>
  <p class="swatch orange-hsl">hsl(30, 100%, 50%)</p>

  <h2>One hue, five lightness steps</h2>
  <p class="swatch step-1 dark">hsl(210, 100%, 15%)</p>
  <p class="swatch step-2 dark">hsl(210, 100%, 30%)</p>
  <p class="swatch step-3">hsl(210, 100%, 50%)</p>
  <p class="swatch step-4">hsl(210, 100%, 75%)</p>
  <p class="swatch step-5">hsl(210, 100%, 90%)</p>

  <h2>A named color</h2>
  <p class="swatch named">tomato</p>
</body>
</html>
```

**style.css**

```css
/* Page text and background. The selector (body) says what to style;
   each declaration is a property, a colon, a value and a semicolon. */
body {
  color: #1a1a1a;
  background-color: #ffffff;
  font-family: system-ui, sans-serif;
  max-width: 40rem;
  margin: 2rem auto;
  padding: 0 1rem;
}

/* A grouping selector: two selectors, one rule. */
h1, h2 {
  color: #003366;
}

/* A class selector: every element with class="swatch" gets this. */
.swatch {
  padding: 1rem;
  margin: 0.5rem 0;
  border-radius: 6px;
  font-family: ui-monospace, monospace;
  color: #000000;
}

/* The same blue, written three ways. */
.blue-hex { background-color: #0080FF; }
.blue-rgb { background-color: rgb(0, 128, 255); }
.blue-hsl { background-color: hsl(210, 100%, 50%); }

/* The same orange, written three ways. */
.orange-hex { background-color: #FF8000; }
.orange-rgb { background-color: rgb(255, 128, 0); }
.orange-hsl { background-color: hsl(30, 100%, 50%); }

/* Same hue and saturation; only the lightness changes. */
.step-1 { background-color: hsl(210, 100%, 15%); }
.step-2 { background-color: hsl(210, 100%, 30%); }
.step-3 { background-color: hsl(210, 100%, 50%); }
.step-4 { background-color: hsl(210, 100%, 75%); }
.step-5 { background-color: hsl(210, 100%, 90%); }

/* Dark backgrounds need light text to stay readable. */
.dark { color: #ffffff; }

.named { background-color: tomato; }
```

## What every part does

| Code | What it does |
|---|---|
| `<link rel="stylesheet" href="style.css">` | Connects the HTML page to a CSS file. It goes in the head. The browser fetches the file and applies its rules to the page. |
| `body { ... }` | A rule: a selector (body) and a block of declarations. The selector says which elements; the declarations say how they look. |
| `color: #1a1a1a;` | A declaration: property, colon, value, semicolon. color sets the text color, and background-color sets what is behind it. |
| `h1, h2 { ... }` | A comma makes a grouping selector: one rule for both elements. |
| `.swatch { ... }` | A class selector. The dot means "any element with class swatch". A class can be reused on any number of elements, and an element can carry several classes, as in class="swatch step-1 dark". |
| `#0080FF` | Hex: two digits each for red, green and blue, base 16. 00 is none and FF is full. #0080FF is no red, half green and full blue. |
| `rgb(0, 128, 255)` | The same three numbers in plain decimal, 0 to 255. |
| `hsl(210, 100%, 50%)` | Hue (an angle on the color wheel, 210 is blue), saturation (how vivid) and lightness (0% black, 100% white). To make a color lighter or darker you change one number. |
| `tomato` | A named color. CSS has about 140. They are good for quick tests, and awkward for a design system. |
| `.dark { color: #ffffff; }` | Text and background need enough difference in brightness to read. Dark backgrounds need light text and the other way round.  |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 1, 2 and 3 have solutions. Try them first.

## Next

Next: [08 Menu Board](../../05-lists-and-tables/08-menu-board/README.md) starts Phase 5 and organizes content into lists.
