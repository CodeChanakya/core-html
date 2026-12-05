# Break it on purpose · Project 25

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-missing-skip-target.html

**A skip link that points nowhere.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <a href="#main">Skip to main content</a>
  <main>
    <h1>Home</h1>
  </main>
</body>
</html>
```

The link is there but main has no id, so following it does nothing. A keyboard user is left tabbing through the whole navigation on every page.

**Your turn:** fix the file, then open it again and see the difference.

## 02-div-as-button.html

**A div pretending to be a button.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <div role="button" tabindex="0">Save</div>
</body>
</html>
```

A div with a role and a tabindex looks like a button to a screen reader but ignores Enter and Space unless you code both keys yourself. A real button does it all.

**Your turn:** fix the file, then open it again and see the difference.

## 03-button-inside-link.html

**A button nested inside a link.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <a href="next.html"><button type="button">Next page</button></a>
</body>
</html>
```

One control inside another gives the keyboard two tab stops for one action, and screen readers announce a link and a button at once. Pick one: a link goes somewhere, a button does something.

**Your turn:** fix the file, then open it again and see the difference.

