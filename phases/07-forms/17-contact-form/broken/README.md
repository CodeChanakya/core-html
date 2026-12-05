# Break it on purpose · Project 17

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-input-without-label.html

**A field with no label.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <form action="#">
    <input type="text" name="name">
    <button type="submit">Send</button>
  </form>
</body>
</html>
```

A placeholder is not a label. This field has nothing a screen reader can announce, and a smaller tap target.

**Your turn:** fix the file, then open it again and see the difference.

## 02-no-submit.html

**A form with no way to send it.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <form action="#">
    <label for="q">Search</label>
    <input type="text" id="q" name="q">
  </form>
</body>
</html>
```

Without a submit button, pointer and switch users have nothing to press. Pressing Enter may work, but it should not be the only way.

**Your turn:** fix the file, then open it again and see the difference.

## 03-no-type.html

**An input without a type.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <form action="#">
    <label for="n">Name</label>
    <input id="n" name="n">
    <button type="submit">Send</button>
  </form>
</body>
</html>
```

With no type the browser uses text, which is right, but it hides intent. Write the type so every reader, human or tool, sees what the field is.

**Your turn:** fix the file, then open it again and see the difference.

