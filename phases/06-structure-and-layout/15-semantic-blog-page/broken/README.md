# Break it on purpose · Project 15

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-two-mains.html

**Two main regions.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <main>One</main>
  <main>Two</main>
</body>
</html>
```

A page has one main content area. With two, a screen reader user who jumps to main cannot tell which is the real one.

**Your turn:** fix the file, then open it again and see the difference.

## 02-unlabelled-navs.html

**Two navigation blocks with no names.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <nav><a href="#a">A</a></nav>
  <nav><a href="#b">B</a></nav>
</body>
</html>
```

Both are announced as "navigation". Give each a label, such as Main and Footer, so people can choose.

**Your turn:** fix the file, then open it again and see the difference.

## 03-div-with-role.html

**A div where an element already exists.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <div role="navigation"><a href="#a">A</a></div>
</body>
</html>
```

The role works, but the native nav element does the same with no attribute to forget. Use the element first and ARIA only when none exists.

**Your turn:** fix the file, then open it again and see the difference.

