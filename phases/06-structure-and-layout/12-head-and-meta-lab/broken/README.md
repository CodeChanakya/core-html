# Break it on purpose · Project 12

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-long-title.html

**A title far too long.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>A very long title that goes on and on and on, far beyond what a tab or a search result can show to anyone at all</title>
</head>
<body>
  <h1>Page</h1>
</body>
</html>
```

Search results cut titles at about 60 characters and tabs cut them sooner, so the part that matters should come first.

**Your turn:** fix the file, then open it again and see the difference.

## 02-two-titles.html

**Two title elements.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
  <title>Second title</title>
</head>
<body>
  <h1>Page</h1>
</body>
</html>
```

Only one title is allowed. Browsers use the first and ignore the rest, so the extra one hides a mistake.

**Your turn:** fix the file, then open it again and see the difference.

## 03-meta-refresh.html

**A page that reloads itself after a delay.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
  <meta http-equiv="refresh" content="30">
</head>
<body>
  <h1>Page</h1>
</body>
</html>
```

A timed refresh moves or reloads the page without the visitor asking, which breaks reading with a screen reader and loses form input. A redirect should be done on the server, and a page that updates should offer a button.

**Your turn:** fix the file, then open it again and see the difference.

