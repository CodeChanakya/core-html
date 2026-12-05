# Break it on purpose · Project 02

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-duplicate-id.html

**Two elements with the same id.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <h1 id="top">First</h1>
  <h2 id="top">Second</h2>
</body>
</html>
```

Browsers do not complain. But a link to #top, a style for #top or a script that looks it up will only ever find the first one.

**Your turn:** fix the file, then open it again and see the difference.

## 02-unquoted-attribute.html

**An attribute value without quotes.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <p title=Click here for more>Hover me.</p>
</body>
</html>
```

Without quotes the value ends at the first space, so the title is only "Click", and "here", "for" and "more" become attributes that do nothing. Always quote values.

**Your turn:** fix the file, then open it again and see the difference.

## 03-uppercase-tags.html

**Tag names in capital letters.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <P>Capital letters work in a browser, but nobody writes them any more.</P>
</body>
</html>
```

HTML is not case sensitive, so this page displays fine. The convention is lowercase, and consistent code is easier to read and to search.

**Your turn:** fix the file, then open it again and see the difference.

