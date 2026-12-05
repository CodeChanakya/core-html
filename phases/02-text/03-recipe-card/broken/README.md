# Break it on purpose · Project 03

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-skipped-heading.html

**A heading level is skipped.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <h1>Masala Chai</h1>
  <h3>Ingredients</h3>
  <p>Tea, milk, water.</p>
</body>
</html>
```

The page looks fine, with a smaller heading than expected. But the outline now has a hole, and a screen reader user who lists headings by level will find a missing one.

**Your turn:** fix the file, then open it again and see the difference.

## 02-empty-heading.html

**A heading with no text.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <h1>Masala Chai</h1>
  <h2></h2>
  <p>Tea, milk, water.</p>
</body>
</html>
```

An empty heading shows as nothing on the page, but it still appears in the outline as a nameless entry.

**Your turn:** fix the file, then open it again and see the difference.

## 03-font-tag.html

**A tag that was removed from HTML.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <h1>Masala Chai</h1>
  <p><font color="red">Do not boil over.</font></p>
</body>
</html>
```

The font element is from the 1990s and was removed from the standard. Browsers still draw it, but styling belongs in CSS, and warnings belong in strong or mark.

**Your turn:** fix the file, then open it again and see the difference.

