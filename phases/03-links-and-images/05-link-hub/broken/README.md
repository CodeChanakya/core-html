# Break it on purpose · Project 05

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-wrong-path.html

**A link with no words in it.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <p><a href="https://example.com/"></a></p>
</body>
</html>
```

An empty link has nothing to click, and a screen reader announces just "link". Every link needs text, or an image with an alt, that says where it goes.

**Your turn:** fix the file, then open it again and see the difference.

## 02-bad-target.html

**A target name that is not allowed.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <p><a href="https://example.com/" target="_new">Example</a></p>
</body>
</html>
```

Names that start with an underscore are reserved for the four keywords _blank, _self, _parent and _top. "_new" is not one of them, and browsers treat unknown names as the name of a window to reuse, which is rarely what the author meant.

**Your turn:** fix the file, then open it again and see the difference.

## 03-missing-anchor.html

**A fragment link to an id that does not exist.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <h1 id="top">Page</h1>
  <p><a href="#bottom">Jump to the bottom</a></p>
</body>
</html>
```

Clicking does nothing, because no element has id="bottom". The page is valid HTML, so nothing complains. Only clicking the link shows that nothing happens.

**Your turn:** fix the file, then open it again and see the difference.

