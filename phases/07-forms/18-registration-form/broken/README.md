# Break it on purpose · Project 18

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-duplicate-field-name.html

**Two fields with the same name.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <form action="#">
    <label for="a">First</label>
    <input type="text" id="a" name="n">
    <label for="b">Second</label>
    <input type="text" id="b" name="n">
    <button type="submit">Send</button>
  </form>
</body>
</html>
```

Both values are sent under one key, and the server usually sees only one of them. (Radios and checkbox groups share a name on purpose; text fields should not.)

**Your turn:** fix the file, then open it again and see the difference.

## 02-wrong-autocomplete.html

**An autocomplete token that does not exist.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <form action="#">
    <label for="a">Name</label>
    <input type="text" id="a" name="a" autocomplete="nam">
    <button type="submit">Send</button>
  </form>
</body>
</html>
```

An unknown token is ignored, so the browser does not fill the field. The list of valid tokens is in the HTML standard.

**Your turn:** fix the file, then open it again and see the difference.

## 03-maxlength-on-checkbox.html

**An attribute that the input type does not support.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <form action="#">
    <label for="a">Agree</label>
    <input type="checkbox" id="a" name="a" maxlength="3">
    <button type="submit">Send</button>
  </form>
</body>
</html>
```

maxlength applies to text-like inputs. On a checkbox it does nothing, which hints that the author expected something that will not happen.

**Your turn:** fix the file, then open it again and see the difference.

