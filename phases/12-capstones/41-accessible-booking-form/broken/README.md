# Break it on purpose · Project 41

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-field-without-label.html

**A phone field with no label.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <form action="pages/echo.html">
    <input type="tel" name="phone" placeholder="Phone number">
  </form>
</body>
</html>
```

The placeholder vanishes when the person types and is not a label. A screen reader may say only "edit text".

**Your turn:** fix the file, then open it again and see the difference.

## 02-duplicate-error-id.html

**Two error messages with the same id.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <form action="pages/echo.html">
    <label for="a">Name</label><input id="a" aria-describedby="err">
    <span id="err">Enter your name.</span>
    <label for="b">Email</label><input id="b" aria-describedby="err">
    <span id="err">Enter your email.</span>
  </form>
</body>
</html>
```

Both fields point at the first message. The email field is described by the name error.

**Your turn:** fix the file, then open it again and see the difference.

## 03-button-without-type.html

**A button with no type inside a form.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <form action="pages/echo.html">
    <button>Book my table</button>
  </form>
</body>
</html>
```

A button in a form submits by default, but the markup does not say so. Any later button added without a type would submit too.

**Your turn:** fix the file, then open it again and see the difference.

