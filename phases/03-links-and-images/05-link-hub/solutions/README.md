# Solutions · Project 05 · Link Hub

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 1: A third page

File: [`ex01.html`](ex01.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Link Hub</title>
</head>
<body>
  <h1 id="top">Link Hub</h1>
  <p>A small site of three pages that link to each other, to places on the same page, and to the wider web.</p>

  <h2 id="pages">Pages in this site</h2>
  <p><a href="../pages/tools.html">Tools I use</a><br>
  <a href="../pages/reading.html">Reading list</a><br>
  <a href="ex01-about.html">About this site</a></p>

  <h2 id="web">Elsewhere on the web</h2>
  <p>The <a href="https://developer.mozilla.org/en-US/docs/Web/HTML" target="_blank" rel="noopener noreferrer">MDN guide to HTML</a> opens in a new tab. The <a href="https://html.spec.whatwg.org/">HTML standard</a> opens in this one.</p>

  <h2 id="contact">Contact</h2>
  <p>Email <a href="mailto:hello@example.com">hello@example.com</a> or call <a href="tel:+911234567890">+91&nbsp;12345&nbsp;67890</a>.</p>

  <p><a href="#top">Back to the top</a></p>
</body>
</html>
```

## Exercise 3: A link to a place on the page

File: [`ex03.html`](ex03.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Link Hub</title>
</head>
<body>
  <h1 id="top">Link Hub</h1>
  <p>A small site of three pages that link to each other, to places on the same page, and to the wider web.</p>

  <h2 id="pages">Pages in this site</h2>
  <p><a href="../pages/tools.html">Tools I use</a><br>
  <a href="../pages/reading.html">Reading list</a></p>

  <h2 id="web">Elsewhere on the web</h2>
  <p>The <a href="https://developer.mozilla.org/en-US/docs/Web/HTML" target="_blank" rel="noopener noreferrer">MDN guide to HTML</a> opens in a new tab. The <a href="https://html.spec.whatwg.org/">HTML standard</a> opens in this one.</p>

  <h2 id="contact">Contact</h2>
  <p>Email <a href="mailto:hello@example.com">hello@example.com</a> or call <a href="tel:+911234567890">+91&nbsp;12345&nbsp;67890</a>.</p>

  <p><a href="#contact">Jump to contact</a> | <a href="#top">Back to the top</a></p>
</body>
</html>
```

## Exercise 5: Same-tab link

File: [`ex05.html`](ex05.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Link Hub</title>
</head>
<body>
  <h1 id="top">Link Hub</h1>
  <p>A small site of three pages that link to each other, to places on the same page, and to the wider web.</p>

  <h2 id="pages">Pages in this site</h2>
  <p><a href="../pages/tools.html">Tools I use</a><br>
  <a href="../pages/reading.html">Reading list</a></p>

  <h2 id="web">Elsewhere on the web</h2>
  <p>The <a href="https://developer.mozilla.org/en-US/docs/Web/HTML">MDN guide to HTML</a> opens in a new tab. The <a href="https://html.spec.whatwg.org/">HTML standard</a> opens in this one.</p>

  <h2 id="contact">Contact</h2>
  <p>Email <a href="mailto:hello@example.com">hello@example.com</a> or call <a href="tel:+911234567890">+91&nbsp;12345&nbsp;67890</a>.</p>

  <p><a href="#top">Back to the top</a></p>
</body>
</html>
```

