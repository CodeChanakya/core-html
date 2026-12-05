# 22 · Canvas Sketchpad

**Phase 08 · Media and graphics** &nbsp;|&nbsp; **Level:** Intermediate &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: canvas, 2D context, Pointer events, Keyboard alternative &nbsp;|&nbsp; Course material: Topic 43

---

## The problem

Every other element in this course is a thing the browser already knows how to draw. A canvas is blank: a grid of pixels, and your script decides what goes on each one. It is how games, charts and drawing tools are made in a web page.

This page is a sketchpad: you drag to draw, pick a color and a brush size, stamp shapes, and clear. The page also has stamp buttons, because a drawing surface that only works with a mouse leaves keyboard users with nothing.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-22.svg"><img alt="Flow of Project 22, Canvas Sketchpad, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-22.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A whiteboard: a pen that follows your hand, a marker box for colors, a sponge to wipe it all away. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | A canvas has no memory of shapes: once painted, they are only pixels. To move, undo or select something, keep your own list of what you drew and redraw it. For sharp lines on high-density screens, scale the canvas by devicePixelRatio. |

<details>
<summary>Text version of the flow</summary>

1. **A pointer moves over the canvas** (Input): Mouse, pen and touch all produce the same pointer events. (`pointerdown, pointermove`)
2. **The position is converted** (Work): Screen coordinates are scaled to canvas pixels, because the canvas may be shown smaller than it really is. (`getBoundingClientRect`)
3. **A line is added to the path** (Work): lineTo extends the path to the new point and stroke paints it with the chosen color and width. (`ctx.lineTo, ctx.stroke`)
4. **The tools set the rules** (Check): Swatches set the color, the slider the width, and aria-pressed says which swatch is on. (`aria-pressed`)
5. **Pixels on the canvas** (Result): The picture is nothing but pixels. (`getImageData`)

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
  <title>Canvas Sketchpad</title>
  <link rel="stylesheet" href="style.css">
  <script src="sketch.js" defer></script>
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

**style.css**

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

## What every part does

| Code | What it does |
|---|---|
| `<canvas width="400" height="240">` | The drawing surface. width and height set the number of pixels, not the size on the screen; CSS can scale it. |
| `Text inside canvas` | Fallback content for browsers without canvas support. It is also all a screen reader finds, so say what is there. |
| `canvas.getContext("2d")` | Gets the object with the drawing commands: lines, rectangles, arcs, text and fills. |
| `ctx.fillRect(x, y, w, h)` | Fills a rectangle. (0, 0) is the top left corner; x grows to the right and y grows downward. |
| `beginPath, lineTo, stroke` | Describe a path point by point, then draw its outline. A path is only drawn when you call stroke() or fill(). |
| `pointerdown, pointermove, pointerup` | One set of events for mouse, pen and touch. setPointerCapture keeps events coming even if the pointer leaves the canvas mid-stroke. |
| `getBoundingClientRect()` | The size and position of the canvas on screen. The script scales pointer positions from screen pixels to canvas pixels. |
| `touch-action: none` | Tells the browser not to scroll or zoom when a finger moves on the canvas. |
| `aria-pressed` | Says whether a toggle button is on. The selected color button announces as pressed. |
| `<output for="size">` | A live result tied to the input it describes. Here it shows the brush size. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 1, 2 and 4 have solutions. Try them first.

## Next

Next: [23 SVG Icon Set](../23-svg-icon-set/README.md) draws shapes that remain shapes: they stay sharp, can be styled and are readable by assistive tools.
