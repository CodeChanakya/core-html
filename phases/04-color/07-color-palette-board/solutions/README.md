# Solutions · Project 07 · Color Palette Board

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 1: A green heading

File: [`ex01.html`](ex01.html) and [`ex01.css`](ex01.css)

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

Styles:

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
  color: #1B5E20;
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

## Exercise 2: A gold swatch

File: [`ex02.html`](ex02.html) and [`ex02.css`](ex02.css)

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

  <h2>Named colors</h2>
  <p class="swatch named">tomato</p>
  <p class="swatch gold">gold</p>
</body>
</html>
```

Styles:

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

.gold { background-color: gold; }
```

## Exercise 3: Step 3 in hex

File: [`ex03.html`](ex03.html) and [`ex03.css`](ex03.css)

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

Styles:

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
.step-3 { background-color: #0080FF; }
.step-4 { background-color: hsl(210, 100%, 75%); }
.step-5 { background-color: hsl(210, 100%, 90%); }

/* Dark backgrounds need light text to stay readable. */
.dark { color: #ffffff; }

.named { background-color: tomato; }
```

