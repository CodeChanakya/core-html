# Break it on purpose · Project 10

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-block-in-span.html

**A block inside an inline element.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <span><div>A block inside a span</div></span>
</body>
</html>
```

A span may only hold inline content. Browsers still draw it, but the nesting is invalid and styles can behave differently from what you expect.

**Your turn:** fix the file, then open it again and see the difference.

## 02-duplicate-class.html

**The same class listed twice.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <div class="block block">Twice</div>
</body>
</html>
```

The second one does nothing. It usually means a copy-and-paste slip, and it makes the code harder to read.

**Your turn:** fix the file, then open it again and see the difference.

## 03-crossed-close.html

**Block and inline closed in the wrong order.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <div><span>Crossed</div></span>
</body>
</html>
```

The span opened last, so it must close first. The browser repairs the tree, but the repair may not be the one you meant.

**Your turn:** fix the file, then open it again and see the difference.

