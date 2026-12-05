# Break it on purpose · Project 38

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-table-without-sections.html

**A table with no head, no body and no header cells.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <h1>Schedule</h1>
  <table>
    <caption>Talks</caption>
    <tr><td>Time</td></tr>
  </table>
</body>
</html>
```

The browser draws it, but the rows are not in a tbody and nothing is marked as a header, so a screen reader cannot say which column a cell belongs to. Use thead, tbody and th with scope.

**Your turn:** fix the file, then open it again and see the difference.

## 02-summary-outside-details.html

**A summary outside a details element.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <h1>Questions</h1>
  <summary>Is lunch included?</summary>
</body>
</html>
```

A summary only works as the first child of details. On its own it does nothing and is not announced as a control.

**Your turn:** fix the file, then open it again and see the difference.

## 03-radio-without-label.html

**A radio button with no label.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <form action="pages/echo.html">
    <input type="radio" name="ticket" value="standard">
  </form>
</body>
</html>
```

A screen reader says "radio button, not checked" and nothing about what it chooses.

**Your turn:** fix the file, then open it again and see the difference.

