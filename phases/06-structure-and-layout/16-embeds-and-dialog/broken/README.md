# Break it on purpose · Project 16

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-iframe-without-title.html

**An iframe with no title.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <iframe src="x.html"></iframe>
</body>
</html>
```

A screen reader announces the frame as "frame" with nothing else. With a title it says what is inside.

**Your turn:** fix the file, then open it again and see the difference.

## 02-summary-outside-details.html

**A summary with no details.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <summary>Orphan</summary>
</body>
</html>
```

The summary only works as the first child of a details element. By itself it is just an unlabelled bit of text.

**Your turn:** fix the file, then open it again and see the difference.

## 03-details-without-summary.html

**A details element with no summary.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <details>
    <p>Hidden text</p>
  </details>
</body>
</html>
```

Without a summary the browser invents a label such as "Details", which says nothing about what is inside.

**Your turn:** fix the file, then open it again and see the difference.

