# Break it on purpose · Project 35

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-missing-script.html

**A lab whose script is missing.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <input type="text" id="text" aria-label="Your text">
  <script src="missing-encoding.js" defer></script>
</body>
</html>
```

The counts stay empty and nothing in the page says why. A missing file is the quietest bug there is.

**Your turn:** fix the file, then open it again and see the difference.

## 02-input-without-label.html

**A text field with no label.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <input type="text" id="text" value="Hello">
</body>
</html>
```

A screen reader announces just "edit text". Placeholder text or nearby words do not count as a label.

**Your turn:** fix the file, then open it again and see the difference.

## 03-image-without-alt.html

**A picture of text with no alt.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <img src="logo.png" width="40" height="40">
</body>
</html>
```

Without alt, a screen reader may read the file name instead. Text in an image is also invisible to search.

**Your turn:** fix the file, then open it again and see the difference.

