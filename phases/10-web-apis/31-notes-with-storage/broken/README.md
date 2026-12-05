# Break it on purpose · Project 31

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-missing-script.html

**A notes page whose script is missing.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <form id="note-form">
    <label for="note">New note</label>
    <textarea id="note"></textarea>
  </form>
  <script src="missing-notes.js" defer></script>
</body>
</html>
```

The form shows, you type, you press the button, and nothing is saved, with no message. The 404 is only in the console. The form does nothing, and the Console in the developer tools names the missing file.

**Your turn:** fix the file, then open it again and see the difference.

## 02-textarea-without-label.html

**A textarea with no label.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <textarea name="note" placeholder="Write a note"></textarea>
</body>
</html>
```

A placeholder vanishes as you type and is not a label. A screen reader says "edit text" and nothing more.

**Your turn:** fix the file, then open it again and see the difference.

## 03-bad-rows.html

**A textarea with rows that is not a number.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <label for="note">Note</label>
  <textarea id="note" rows="three"></textarea>
</body>
</html>
```

rows must be a positive whole number. A word is ignored and the browser uses its default, so the size you wanted never appears.

**Your turn:** fix the file, then open it again and see the difference.

