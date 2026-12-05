# Break it on purpose · Project 27

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-unknown-color-input-type.html

**An input type that does not exist.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <label for="c">Color</label>
  <input type="colour" id="c">
</body>
</html>
```

The browser falls back to a plain text field, so the user gets no picker and no hint. The spelling is color.

**Your turn:** fix the file, then open it again and see the difference.

## 02-unlabelled-color-field.html

**A color field with no label.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <input type="text" name="fg" value="#1a1a1a">
</body>
</html>
```

A screen reader says only "edit text". Nothing tells the user it expects a text color. Every field needs a label, visible or an aria-label.

**Your turn:** fix the file, then open it again and see the difference.

## 03-missing-script.html

**A checker whose script is missing.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <input type="text" id="fg" value="#1a1a1a" aria-label="Text color">
  <output id="ratio">0:1</output>
  <script src="missing-contrast.js" defer></script>
</body>
</html>
```

The page opens and looks complete, but the result never changes. The browser only logs a 404.

**Your turn:** fix the file, then open it again and see the difference.

