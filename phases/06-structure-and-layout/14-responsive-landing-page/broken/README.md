# Break it on purpose · Project 14

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-missing-stylesheet.html

**A stylesheet that is not where the link says.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
  <link rel="stylesheet" href="missing.css">
</head>
<body>
  <h1>Page</h1>
</body>
</html>
```

The page loads, the style sheet silently does not, and everything falls back to browser defaults. The browser only logs a quiet 404, and the page just looks unstyled.

**Your turn:** fix the file, then open it again and see the difference.

## 02-timed-redirect.html

**A timed redirect on a landing page.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
  <meta http-equiv="refresh" content="5; url=other.html">
</head>
<body>
  <h1>Page</h1>
</body>
</html>
```

Redirecting by timer, instead of from the server, surprises users and assistive technology, and gets the original page ignored by search engines.

**Your turn:** fix the file, then open it again and see the difference.

## 03-empty-link.html

**A call to action with no words.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <a class="cta" href="#pricing"></a>
</body>
</html>
```

An empty link is invisible to a screen reader and cannot be understood from a list of links.

**Your turn:** fix the file, then open it again and see the difference.

