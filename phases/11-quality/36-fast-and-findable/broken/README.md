# Break it on purpose · Project 36

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-missing-script.html

**A page whose script is missing.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <p id="r-title">Checking</p>
  <script src="missing-report.js" defer></script>
</body>
</html>
```

The table stays on "Checking" forever and nothing says why. A missing script is quiet.

**Your turn:** fix the file, then open it again and see the difference.

## 02-image-without-alt.html

**An image with no alt.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <img src="photo.png" width="200" height="140" loading="lazy">
</body>
</html>
```

Fast does not mean accessible. Without alt, a screen reader may read the file name, and a search engine cannot index the picture.

**Your turn:** fix the file, then open it again and see the difference.

## 03-duplicate-id.html

**Two cells with the same id.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <p id="r-title">One</p>
  <p id="r-title">Two</p>
</body>
</html>
```

The script fills only the first. The second stays "Checking" and looks like the report is broken.

**Your turn:** fix the file, then open it again and see the difference.

