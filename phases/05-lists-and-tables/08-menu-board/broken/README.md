# Break it on purpose · Project 08

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-li-outside-list.html

**A list item with no list around it.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <li>Masala chai</li>
</body>
</html>
```

The browser still draws the text, but the item is not part of any list, so screen readers cannot say "list, 3 items".

**Your turn:** fix the file, then open it again and see the difference.

## 02-text-in-list.html

**Text placed straight inside a list.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <ul>
    <p>Our drinks:</p>
    <li>Masala chai</li>
  </ul>
</body>
</html>
```

Only li (and script-supporting elements) may sit directly inside ul or ol. Put the intro paragraph before the list.

**Your turn:** fix the file, then open it again and see the difference.

## 03-bad-type.html

**A numbering type that does not exist.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <ol type="x">
    <li>Masala chai</li>
  </ol>
</body>
</html>
```

The type attribute accepts 1, a, A, i and I. Any other value is ignored and the list is numbered with 1, 2, 3. (CSS list-style-type is the modern way to choose numbering.)

**Your turn:** fix the file, then open it again and see the difference.

