# Break it on purpose · Project 07

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-inline-style.html

**A style written on the element.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <p style="color: red">Warning</p>
</body>
</html>
```

It works, but the rule lives in the HTML, cannot be reused, and wins against almost any rule in the style sheet. Put it in a class instead.

**Your turn:** fix the file, then open it again and see the difference.

## 02-bgcolor-attribute.html

**A color attribute from old HTML.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body bgcolor="#ffffcc">
  <p>Old-style page color.</p>
</body>
</html>
```

bgcolor, text and link attributes on body were replaced by CSS. Browsers still honour them, so the page looks right; the standard says not to.

**Your turn:** fix the file, then open it again and see the difference.

## 03-link-without-href.html

**A stylesheet link with no address.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
  <link rel="stylesheet">
</head>
<body>
  <p>This page asks for a style sheet but never says where it is.</p>
</body>
</html>
```

Nothing loads, no error is shown, and the page falls back to plain browser styles.

**Your turn:** fix the file, then open it again and see the difference.

