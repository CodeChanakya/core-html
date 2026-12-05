# Break it on purpose · Project 22

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-duplicate-canvas-id.html

**Two canvases with the same id.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <canvas id="pad" width="100" height="50"></canvas>
  <canvas id="pad" width="100" height="50"></canvas>
</body>
</html>
```

document.querySelector("#pad") finds only the first one, so the script paints on one canvas while the other stays blank. A browser will not tell you.

**Your turn:** fix the file, then open it again and see the difference.

## 02-missing-script.html

**A page whose script is not there.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <canvas id="pad" width="100" height="50"></canvas>
  <script src="missing-sketch.js" defer></script>
</body>
</html>
```

The canvas shows as an empty box and nothing in the page looks wrong. The only clue is a 404 in the Network panel, or this check.

**Your turn:** fix the file, then open it again and see the difference.

## 03-button-in-canvas.html

**A button with no type.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <canvas width="100" height="50">
    <button>Draw</button>
  </canvas>
</body>
</html>
```

A button without a type is a submit button. Inside a form it would send the form. Always write type="button" for buttons that run a script.

**Your turn:** fix the file, then open it again and see the difference.

