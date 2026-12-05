# Break it on purpose · Project 37

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-no-skip-target.html

**A skip link that points nowhere.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <a href="#main">Skip to content</a>
  <h1>Sam Patel</h1>
</body>
</html>
```

The link is there, but nothing on the page has id="main". Pressing it does nothing, so a keyboard user gains nothing.

**Your turn:** fix the file, then open it again and see the difference.

## 02-card-image-without-alt.html

**A project picture with no alt.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <h1>Selected work</h1>
  <img src="work-1.svg" width="320" height="180">
</body>
</html>
```

The attribute is missing, not empty. A screen reader may read the file name. Use alt="" for decoration.

**Your turn:** fix the file, then open it again and see the difference.

## 03-form-field-without-label.html

**A contact field with no label.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <form action="pages/echo.html">
    <input type="email" name="email" placeholder="Email">
  </form>
</body>
</html>
```

A placeholder disappears when you type and is not a label. A screen reader may announce only "edit text".

**Your turn:** fix the file, then open it again and see the difference.

