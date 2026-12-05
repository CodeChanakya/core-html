# Break it on purpose · Project 11

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-no-type.html

**A button with no type.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <form action="#">
    <button>Clear</button>
  </form>
</body>
</html>
```

Inside a form, a button with no type is a submit button. This one will send the form when the visitor only wanted to clear it.

**Your turn:** fix the file, then open it again and see the difference.

## 02-link-in-button.html

**A link inside a button.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <button type="button"><a href="#top">Go</a></button>
</body>
</html>
```

A button must not contain interactive content. Two controls inside each other confuse both the keyboard and screen readers.

**Your turn:** fix the file, then open it again and see the difference.

## 03-input-button.html

**An input that should be a button.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <input type="button" value="Save">
</body>
</html>
```

The button element can hold text, icons and markup. An input of type button only holds a plain value, and it is the older way.

**Your turn:** fix the file, then open it again and see the difference.

