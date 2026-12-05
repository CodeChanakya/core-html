# Break it on purpose · Project 29

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-draggable-typo.html

**A draggable attribute with the wrong value.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <ul>
    <li draggable="yes">Write the intro</li>
  </ul>
</body>
</html>
```

draggable accepts true, false or auto. "yes" is ignored, so the card cannot be dragged and nothing says why.

**Your turn:** fix the file, then open it again and see the difference.

## 02-button-without-type.html

**A card button with no type.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <ul>
    <li><button aria-label="Move right">&rarr;</button></li>
  </ul>
</body>
</html>
```

Inside a form it would submit the form. Always type="button" for buttons that only run a script.

**Your turn:** fix the file, then open it again and see the difference.

## 03-icon-button-without-name.html

**An arrow button with no accessible name.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <button type="button"></button>
</body>
</html>
```

A button with no text and no aria-label has no name at all. A screen reader says only "button". The arrows on this board all carry a label for that reason.

**Your turn:** fix the file, then open it again and see the difference.

