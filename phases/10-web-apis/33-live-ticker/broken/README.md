# Break it on purpose · Project 33

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-script-missing.html

**A page whose script is missing.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <p id="status" role="status">Connecting...</p>
  <script src="missing-ticker.js" defer></script>
</body>
</html>
```

The status line says Connecting forever. Nothing ever tries to connect, because the script that would is not there.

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
  <p id="price">100</p>
  <p id="price">101</p>
</body>
</html>
```

The script writes into the first #price. The second stays frozen, and the ticker looks stuck for half the page.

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
  <button id="pause">Pause</button>
</body>
</html>
```

A button with no type submits any form around it. Pause and Resume must be type="button".

**Your turn:** fix the file, then open it again and see the difference.

