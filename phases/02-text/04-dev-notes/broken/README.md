# Break it on purpose · Project 04

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-raw-ampersand.html

**An ampersand written as it is.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <p>Fish & chips</p>
</body>
</html>
```

Browsers forgive it here, because "& " cannot start an entity. The risk is a later change, such as "Fish &chips", which the parser may read as a broken entity. Always write &amp;.

**Your turn:** fix the file, then open it again and see the difference.

## 02-unknown-entity.html

**An entity that does not exist.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <p>&copyright; 2026</p>
</body>
</html>
```

The browser cannot find "copyright" in its list of entity names, so it shows the characters as typed. The real name is &copy;.

**Your turn:** fix the file, then open it again and see the difference.

## 03-pre-in-paragraph.html

**A pre block inside a paragraph.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <p>Run this:
    <pre><code>git status</code></pre>
  </p>
</body>
</html>
```

A paragraph can only hold inline content. The parser closes the paragraph the moment it sees pre, so the final closing p has nothing to close, and an empty paragraph appears after it.

**Your turn:** fix the file, then open it again and see the difference.

