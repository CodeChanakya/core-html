# Break it on purpose · Project 13

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-align-attribute.html

**Floating with an old attribute.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <img src="x.svg" alt="Sun" width="10" height="10" align="right">
</body>
</html>
```

The align attribute on images did what float does now. It was removed from the standard, and CSS replaced it.

**Your turn:** fix the file, then open it again and see the difference.

## 02-center-tag.html

**Centering with a removed element.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <center>Centered</center>
</body>
</html>
```

The center element is gone from HTML. In CSS, margin: 0 auto centers a block, and flexbox or grid centers anything.

**Your turn:** fix the file, then open it again and see the difference.

## 03-inline-float.html

**Layout written on the element.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <div style="float: left; width: 50%">Left</div>
</body>
</html>
```

Layout rules in style attributes cannot be reused, cannot respond to screen size, and beat almost every rule in the style sheet.

**Your turn:** fix the file, then open it again and see the difference.

