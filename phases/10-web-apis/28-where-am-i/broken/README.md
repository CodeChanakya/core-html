# Break it on purpose · Project 28

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-geolocation-script-missing.html

**A page whose script is not there.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <button type="button" id="find">Find me</button>
  <script src="missing-geo.js" defer></script>
</body>
</html>
```

The button shows and does nothing. Nothing says why until you open the console. The button does nothing, and the Console in the developer tools names the missing file.

**Your turn:** fix the file, then open it again and see the difference.

## 02-implicit-button-type.html

**A button with no type.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <button id="find">Find me</button>
</body>
</html>
```

A button without a type is a submit button and sends a form it is in. Write type="button" for every button that runs a script.

**Your turn:** fix the file, then open it again and see the difference.

## 03-duplicate-id.html

**Two elements with the same id.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <p id="status">Not asked yet.</p>
  <p id="status">Stopped.</p>
</body>
</html>
```

The script writes into the first #status and the second never changes. The page looks as if the message is stuck.

**Your turn:** fix the file, then open it again and see the difference.

