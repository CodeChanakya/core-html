# Exercises · Project 22 · Canvas Sketchpad

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 1, 2 and 4 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Start with a bigger brush: make the size slider begin at 8, and check the number beside it agrees.

<details><summary>Hint</summary>

Change value on the input and the text inside the output.

</details>

### 2. Beginner

Add a green swatch. Does the script need to change?

<details><summary>Hint</summary>

Copy a swatch button, change data-color and the text. The script handles every .swatch.

</details>

### 3. Beginner

Give the canvas a thicker, differently colored frame in the CSS.

<details><summary>Hint</summary>

The frame is drawn with box-shadow, so it does not change the canvas size or the pointer positions. A real border would shift them by its width.

</details>

### 4. Intermediate

Add an Eraser: a swatch that draws in white.

<details><summary>Hint</summary>

An eraser on a canvas is just a brush the same color as the background.

</details>

### 5. Intermediate

Add a Save button that downloads the drawing as a PNG.

<details><summary>Hint</summary>

canvas.toDataURL("image/png") gives a link target; put it in an a element with a download attribute.

</details>

### 6. Challenge

Make lines smooth: round the joins, then store the points and redraw them with quadratic curves.

<details><summary>Hint</summary>

ctx.lineJoin = "round" first, then quadraticCurveTo between midpoints.

</details>

