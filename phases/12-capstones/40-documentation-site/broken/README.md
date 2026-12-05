# Break it on purpose · Project 40

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-dead-link.html

**A next link to a page that does not exist.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <h1>Install Tidy</h1>
  <a rel="next" href="usage-guide.html">Next: Usage</a>
</body>
</html>
```

The link looks right and leads to an error. On a documentation site a dead link sends a reader away from the answer.

**Your turn:** fix the file, then open it again and see the difference.

## 02-dead-anchor.html

**A table of contents link to a heading that does not exist.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <h1>Use Tidy</h1>
  <a href="#options">Options</a>
  <h2 id="option">Options</h2>
</body>
</html>
```

The link says #options and the heading id is option. The page does not move, and nothing says why.

**Your turn:** fix the file, then open it again and see the difference.

## 03-nav-without-label.html

**A role that the element already has.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <nav role="navigation" aria-label="Documentation">
    <a href="index.html">Home</a>
  </nav>
</body>
</html>
```

nav already is a navigation landmark. The extra role changes nothing and shows the author did not know.

**Your turn:** fix the file, then open it again and see the difference.

