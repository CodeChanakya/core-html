# Solutions · Project 22 · Canvas Sketchpad

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 1: A bigger starting brush

File: [`ex01.html`](ex01.html) and [`ex01.css`](ex01.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Canvas Sketchpad</title>
  <link rel="stylesheet" href="style.css">
  <script src="../sketch.js" defer></script>
</head>
<body>
  <header>
    <h1>Canvas Sketchpad</h1>
  </header>
  <main>
    <p>Drag on the white area to draw. A canvas is a grid of pixels; the page paints on it with a script.</p>

    <canvas id="pad" width="400" height="240">
      Your browser does not support the canvas element, so the sketchpad is not available.
    </canvas>

    <div class="tools" role="group" aria-label="Drawing tools">
      <button type="button" class="swatch" data-color="#1a1a1a" aria-pressed="true">Black</button>
      <button type="button" class="swatch" data-color="#c62828" aria-pressed="false">Red</button>
      <button type="button" class="swatch" data-color="#1565c0" aria-pressed="false">Blue</button>
      <label for="size">Brush size</label>
      <input type="range" id="size" min="1" max="30" value="8">
      <output id="size-out" for="size">8</output>
    </div>

    <div class="tools" role="group" aria-label="Shapes and clear">
      <button type="button" id="stamp-circle" class="btn">Stamp a circle</button>
      <button type="button" id="stamp-square" class="btn">Stamp a square</button>
      <button type="button" id="clear" class="btn">Clear</button>
    </div>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #0e5a4a; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 44rem; margin: 0 auto; padding: 1rem; }

/* The drawing surface. touch-action stops the page from scrolling while you draw on a touch screen. */
canvas {
  display: block; max-width: 100%; height: auto;
  box-shadow: 0 0 0 2px #4a5560; border-radius: 8px; background-color: #ffffff;
  touch-action: none; cursor: crosshair;
}

.tools { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; margin-top: 0.75rem; }
.swatch, .btn {
  font: inherit; font-weight: 600; padding: 0.45rem 0.9rem;
  background-color: #ffffff; color: #1a1a1a;
  border: 2px solid #4a5560; border-radius: 8px; cursor: pointer;
}
.swatch { border-left-width: 12px; }
.swatch[aria-pressed="true"] { background-color: #e6f2ef; outline: 2px solid #0e5a4a; }
.btn { background-color: #0e5a4a; color: #ffffff; border-color: #0e5a4a; }
.swatch:focus-visible, .btn:focus-visible, input:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
```

## Exercise 2: A green swatch

File: [`ex02.html`](ex02.html) and [`ex02.css`](ex02.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Canvas Sketchpad</title>
  <link rel="stylesheet" href="style.css">
  <script src="../sketch.js" defer></script>
</head>
<body>
  <header>
    <h1>Canvas Sketchpad</h1>
  </header>
  <main>
    <p>Drag on the white area to draw. A canvas is a grid of pixels; the page paints on it with a script.</p>

    <canvas id="pad" width="400" height="240">
      Your browser does not support the canvas element, so the sketchpad is not available.
    </canvas>

    <div class="tools" role="group" aria-label="Drawing tools">
      <button type="button" class="swatch" data-color="#1a1a1a" aria-pressed="true">Black</button>
      <button type="button" class="swatch" data-color="#c62828" aria-pressed="false">Red</button>
      <button type="button" class="swatch" data-color="#1565c0" aria-pressed="false">Blue</button>
      <button type="button" class="swatch" data-color="#2e7d32" aria-pressed="false">Green</button>
      <label for="size">Brush size</label>
      <input type="range" id="size" min="1" max="30" value="4">
      <output id="size-out" for="size">4</output>
    </div>

    <div class="tools" role="group" aria-label="Shapes and clear">
      <button type="button" id="stamp-circle" class="btn">Stamp a circle</button>
      <button type="button" id="stamp-square" class="btn">Stamp a square</button>
      <button type="button" id="clear" class="btn">Clear</button>
    </div>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #0e5a4a; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 44rem; margin: 0 auto; padding: 1rem; }

/* The drawing surface. touch-action stops the page from scrolling while you draw on a touch screen. */
canvas {
  display: block; max-width: 100%; height: auto;
  box-shadow: 0 0 0 2px #4a5560; border-radius: 8px; background-color: #ffffff;
  touch-action: none; cursor: crosshair;
}

.tools { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; margin-top: 0.75rem; }
.swatch, .btn {
  font: inherit; font-weight: 600; padding: 0.45rem 0.9rem;
  background-color: #ffffff; color: #1a1a1a;
  border: 2px solid #4a5560; border-radius: 8px; cursor: pointer;
}
.swatch { border-left-width: 12px; }
.swatch[aria-pressed="true"] { background-color: #e6f2ef; outline: 2px solid #0e5a4a; }
.btn { background-color: #0e5a4a; color: #ffffff; border-color: #0e5a4a; }
.swatch:focus-visible, .btn:focus-visible, input:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
```

## Exercise 4: An eraser swatch

File: [`ex04.html`](ex04.html) and [`ex04.css`](ex04.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Canvas Sketchpad</title>
  <link rel="stylesheet" href="style.css">
  <script src="../sketch.js" defer></script>
</head>
<body>
  <header>
    <h1>Canvas Sketchpad</h1>
  </header>
  <main>
    <p>Drag on the white area to draw. A canvas is a grid of pixels; the page paints on it with a script.</p>

    <canvas id="pad" width="400" height="240">
      Your browser does not support the canvas element, so the sketchpad is not available.
    </canvas>

    <div class="tools" role="group" aria-label="Drawing tools">
      <button type="button" class="swatch" data-color="#1a1a1a" aria-pressed="true">Black</button>
      <button type="button" class="swatch" data-color="#c62828" aria-pressed="false">Red</button>
      <button type="button" class="swatch" data-color="#1565c0" aria-pressed="false">Blue</button>
      <button type="button" class="swatch" data-color="#ffffff" aria-pressed="false">Eraser</button>
      <label for="size">Brush size</label>
      <input type="range" id="size" min="1" max="30" value="4">
      <output id="size-out" for="size">4</output>
    </div>

    <div class="tools" role="group" aria-label="Shapes and clear">
      <button type="button" id="stamp-circle" class="btn">Stamp a circle</button>
      <button type="button" id="stamp-square" class="btn">Stamp a square</button>
      <button type="button" id="clear" class="btn">Clear</button>
    </div>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #0e5a4a; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 44rem; margin: 0 auto; padding: 1rem; }

/* The drawing surface. touch-action stops the page from scrolling while you draw on a touch screen. */
canvas {
  display: block; max-width: 100%; height: auto;
  box-shadow: 0 0 0 2px #4a5560; border-radius: 8px; background-color: #ffffff;
  touch-action: none; cursor: crosshair;
}

.tools { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; margin-top: 0.75rem; }
.swatch, .btn {
  font: inherit; font-weight: 600; padding: 0.45rem 0.9rem;
  background-color: #ffffff; color: #1a1a1a;
  border: 2px solid #4a5560; border-radius: 8px; cursor: pointer;
}
.swatch { border-left-width: 12px; }
.swatch[aria-pressed="true"] { background-color: #e6f2ef; outline: 2px solid #0e5a4a; }
.btn { background-color: #0e5a4a; color: #ffffff; border-color: #0e5a4a; }
.swatch:focus-visible, .btn:focus-visible, input:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
```

