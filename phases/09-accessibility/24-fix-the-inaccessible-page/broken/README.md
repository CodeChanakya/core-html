# Break it on purpose · Project 24

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-image-without-alt.html

**An image with no alt attribute.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <img src="photo.png" width="100" height="100">
</body>
</html>
```

A screen reader falls back to the file name and reads "photo dot p n g". Say what the image shows, or write alt="" if it is only decoration.

**Your turn:** fix the file, then open it again and see the difference.

## 02-skipped-heading-level.html

**An h1 followed by an h4.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <h1>Greenfield Library</h1>
  <h4>Opening hours</h4>
</body>
</html>
```

Screen reader users move between pages by heading level, so a jump from 1 to 4 makes it look as if three levels of content are missing.

**Your turn:** fix the file, then open it again and see the difference.

## 03-input-without-label.html

**An input that has only a placeholder.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <input type="text" name="email" placeholder="Email address">
</body>
</html>
```

A placeholder disappears when you type, is often too pale to read and is not reliably announced. A real label is always visible and always read.

**Your turn:** fix the file, then open it again and see the difference.

