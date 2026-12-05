# Break it on purpose · Project 09

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-table-in-paragraph.html

**A table inside a paragraph.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <p>Prices:
    <table>
      <caption>Prices</caption>
      <tbody>
        <tr>
          <th scope="row">Student</th>
          <td>500</td>
        </tr>
      </tbody>
    </table>
  </p>
</body>
</html>
```

A paragraph cannot hold a table. The parser closes the paragraph just before the table, and the final closing p is left over.

**Your turn:** fix the file, then open it again and see the difference.

## 02-cell-outside-row.html

**A cell directly inside the table.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <table>
    <caption>Prices</caption>
    <td>Student</td>
  </table>
</body>
</html>
```

td belongs inside a tr. Browsers repair it by adding the missing tbody and tr, so the table appears, but the page source no longer matches the page.

**Your turn:** fix the file, then open it again and see the difference.

## 03-bad-colspan.html

**A span that is not a number.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <table>
    <caption>Prices</caption>
    <tbody>
      <tr>
        <th scope="row">Student</th>
        <td colspan="two">500</td>
      </tr>
    </tbody>
  </table>
</body>
</html>
```

colspan takes a whole number. With "two" the browser falls back to 1, and the cell sits in a single column.

**Your turn:** fix the file, then open it again and see the difference.

