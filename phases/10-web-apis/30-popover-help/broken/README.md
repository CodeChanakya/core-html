# Break it on purpose · Project 30

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-duplicate-popover-id.html

**Two popovers with the same id.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <button type="button" popovertarget="tip">Help</button>
  <div id="tip" popover>First</div>
  <div id="tip" popover>Second</div>
</body>
</html>
```

The button always opens the first one. The second can never be reached, and the page gives no sign of it. Every popover needs its own id.

**Your turn:** fix the file, then open it again and see the difference.

## 02-bad-popover-value.html

**A popover value that does not exist.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <div id="tip" popover="sticky">Help</div>
</body>
</html>
```

popover accepts auto, manual or hint (or nothing, which means auto). "sticky" is not a value, so the browser falls back to auto and the bubble closes when you did not want it to.

**Your turn:** fix the file, then open it again and see the difference.

## 03-button-without-type.html

**A popover button with no type.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <button popovertarget="tip">Help</button>
  <div id="tip" popover>Help text</div>
</body>
</html>
```

In a form, an untyped button also submits the form. Always type="button" for buttons that only open or close something.

**Your turn:** fix the file, then open it again and see the difference.

