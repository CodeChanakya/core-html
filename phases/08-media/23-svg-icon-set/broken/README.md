# Break it on purpose · Project 23

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-image-without-alt.html

**An SVG file used as an img with no alt.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <img src="icon.svg">
</body>
</html>
```

Every img needs alt text. An icon that is decoration should have alt="" so it is skipped; a meaningful one should say what it shows.

**Your turn:** fix the file, then open it again and see the difference.

## 02-missing-sprite-file.html

**An icon taken from a sprite file that does not exist.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <svg class="icon" aria-hidden="true"><use href="missing-icons.svg#i-home"></use></svg>
</body>
</html>
```

The page validates and the icon is simply absent: an empty gap where it should be. Only the Network panel in the developer tools shows the 404.

**Your turn:** fix the file, then open it again and see the difference.

## 03-symbol-outside-svg.html

**A symbol outside an svg.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <symbol id="i-home" viewBox="0 0 24 24"></symbol>
</body>
</html>
```

symbol only has a meaning inside an svg element. Anywhere else it is an unknown element the browser does nothing with.

**Your turn:** fix the file, then open it again and see the difference.

