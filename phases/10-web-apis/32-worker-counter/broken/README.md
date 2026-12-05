# Break it on purpose · Project 32

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-worker-script-missing.html

**A page that loads a script that is missing.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <button type="button" id="run">Count</button>
  <script src="missing-counter.js" defer></script>
</body>
</html>
```

The button does nothing and the page shows no message. A 404 on a script is the quietest way a page can break.

**Your turn:** fix the file, then open it again and see the difference.

## 02-duplicate-id.html

**Two elements with the same id.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <p id="result">First</p>
  <p id="result">Second</p>
</body>
</html>
```

The script finds only the first #result. The second never changes, and the page looks as if the answer is missing.

**Your turn:** fix the file, then open it again and see the difference.

## 03-button-without-type.html

**A button with no type.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <button id="run">Count</button>
</body>
</html>
```

Inside a form it would also submit the form. Always type="button" for a button that only runs a script.

**Your turn:** fix the file, then open it again and see the difference.

