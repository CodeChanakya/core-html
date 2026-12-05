# Break it on purpose · Project 06

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-missing-alt.html

**An image with no alt attribute.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <img src="../images/sunrise.svg" width="400" height="300">
</body>
</html>
```

The picture draws fine. A screen reader, though, reads out the file name or skips the image, and the page offers no text if the image fails to load.

**Your turn:** fix the file, then open it again and see the difference.

## 02-missing-src.html

**An image with no src.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <img alt="A sunrise" width="400" height="300">
</body>
</html>
```

With nothing to load, the browser draws a broken-image icon or nothing at all.

**Your turn:** fix the file, then open it again and see the difference.

## 03-wrong-path.html

**An image whose file is not where the path says.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <img src="images/sunrise.svg" alt="A sunrise" width="400" height="300">
</body>
</html>
```

This file sits in broken/, so the path images/sunrise.svg would have to be broken/images/sunrise.svg, which does not exist. The page is valid HTML, so only looking at the page shows the broken picture. This is the single most common reason an image is missing.

**Your turn:** fix the file, then open it again and see the difference.

