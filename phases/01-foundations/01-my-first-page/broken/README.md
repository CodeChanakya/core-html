# Break it on purpose · Project 01

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-unclosed-paragraph.html

**A paragraph that is never closed.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <h1>Hello, web</h1>
  <p><strong>This text is bold and the strong tag is never closed.</p>
</body>
</html>
```

The strong element is opened inside the paragraph and the paragraph is closed first. Browsers quietly repair this, which is why the mistake can go unnoticed: every later line may turn bold.

**Your turn:** fix the file, then open it again and see the difference.

## 02-no-doctype.html

**The doctype line is missing.**

```html
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <h1>Hello, web</h1>
</body>
</html>
```

Without the doctype, browsers switch to quirks mode, an old compatibility layout. Most pages still look fine, until a margin or a box size is quietly different.

**Your turn:** fix the file, then open it again and see the difference.

## 03-empty-title.html

**A title element with nothing in it.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title></title>
</head>
<body>
  <h1>Hello, web</h1>
</body>
</html>
```

The tab shows the file name instead of a title, bookmarks are unnamed and search results have nothing to show.

**Your turn:** fix the file, then open it again and see the difference.

