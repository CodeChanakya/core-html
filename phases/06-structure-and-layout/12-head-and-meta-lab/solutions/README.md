# Solutions · Project 12 · Head and Meta Lab

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 1: Page name first

File: [`ex01.html`](ex01.html) and [`ex01.css`](ex01.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Head and Meta Lab | CodeChanakya</title>
  <meta name="description" content="A page that explains its own head: the title, the description, the icon and the tags that control how the page is shared.">
  <meta name="author" content="CodeChanakya">
  <meta name="theme-color" content="#0b3d5c">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <link rel="canonical" href="https://example.com/head-and-meta-lab/">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Head and Meta Lab">
  <meta property="og:description" content="Everything a page says about itself before the first word is drawn.">
  <meta property="og:url" content="https://example.com/head-and-meta-lab/">
  <meta name="twitter:card" content="summary">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Head and Meta Lab</h1>
  <p>The head is invisible, and it decides a lot: what the tab says, how the page looks in search results, how a link to it looks when it is shared, and how it scales on a phone. This page has every common item in its own head. Open the source next to the table.</p>

  <table>
    <caption>What each head item does</caption>
    <thead><tr><th scope="col">Item</th><th scope="col">What it controls</th></tr></thead>
    <tbody>
      <tr><th scope="row">charset</th><td>How bytes become characters. First in the head, so the browser knows early.</td></tr>
      <tr><th scope="row">viewport</th><td>Tells phones to use the real device width instead of a zoomed-out desktop width.</td></tr>
      <tr><th scope="row">title</th><td>The tab text, bookmarks and the headline in search results.</td></tr>
      <tr><th scope="row">description</th><td>The summary search engines often show under the title.</td></tr>
      <tr><th scope="row">theme-color</th><td>The color some mobile browsers use for their toolbar.</td></tr>
      <tr><th scope="row">icon</th><td>The small picture on the tab. This page uses an SVG.</td></tr>
      <tr><th scope="row">canonical</th><td>The preferred address when the same page can be reached in several ways.</td></tr>
      <tr><th scope="row">Open Graph</th><td>The title, description and type used when the link is pasted into a chat or a social site.</td></tr>
    </tbody>
  </table>
</body>
</html>
```

Styles:

```css
body {
  font-family: system-ui, sans-serif;
  color: #1a1a1a;
  max-width: 44rem;
  margin: 2rem auto;
  padding: 0 1rem;
  line-height: 1.5;
}
h1 { color: #0b3d5c; }
table { border-collapse: collapse; width: 100%; }
caption { text-align: left; font-weight: 700; padding: 0.5rem 0; }
th, td { border: 1px solid #8a97a3; padding: 0.5rem 0.75rem; text-align: left; vertical-align: top; }
thead th { background-color: #dbe9f4; }
```

## Exercise 2: A new author and color

File: [`ex02.html`](ex02.html) and [`ex02.css`](ex02.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Head and Meta Lab | Core HTML</title>
  <meta name="description" content="A page that explains its own head: the title, the description, the icon and the tags that control how the page is shared.">
  <meta name="author" content="Asha Rao">
  <meta name="theme-color" content="#1b5e20">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <link rel="canonical" href="https://example.com/head-and-meta-lab/">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Head and Meta Lab">
  <meta property="og:description" content="Everything a page says about itself before the first word is drawn.">
  <meta property="og:url" content="https://example.com/head-and-meta-lab/">
  <meta name="twitter:card" content="summary">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Head and Meta Lab</h1>
  <p>The head is invisible, and it decides a lot: what the tab says, how the page looks in search results, how a link to it looks when it is shared, and how it scales on a phone. This page has every common item in its own head. Open the source next to the table.</p>

  <table>
    <caption>What each head item does</caption>
    <thead><tr><th scope="col">Item</th><th scope="col">What it controls</th></tr></thead>
    <tbody>
      <tr><th scope="row">charset</th><td>How bytes become characters. First in the head, so the browser knows early.</td></tr>
      <tr><th scope="row">viewport</th><td>Tells phones to use the real device width instead of a zoomed-out desktop width.</td></tr>
      <tr><th scope="row">title</th><td>The tab text, bookmarks and the headline in search results.</td></tr>
      <tr><th scope="row">description</th><td>The summary search engines often show under the title.</td></tr>
      <tr><th scope="row">theme-color</th><td>The color some mobile browsers use for their toolbar.</td></tr>
      <tr><th scope="row">icon</th><td>The small picture on the tab. This page uses an SVG.</td></tr>
      <tr><th scope="row">canonical</th><td>The preferred address when the same page can be reached in several ways.</td></tr>
      <tr><th scope="row">Open Graph</th><td>The title, description and type used when the link is pasted into a chat or a social site.</td></tr>
    </tbody>
  </table>
</body>
</html>
```

Styles:

```css
body {
  font-family: system-ui, sans-serif;
  color: #1a1a1a;
  max-width: 44rem;
  margin: 2rem auto;
  padding: 0 1rem;
  line-height: 1.5;
}
h1 { color: #0b3d5c; }
table { border-collapse: collapse; width: 100%; }
caption { text-align: left; font-weight: 700; padding: 0.5rem 0; }
th, td { border: 1px solid #8a97a3; padding: 0.5rem 0.75rem; text-align: left; vertical-align: top; }
thead th { background-color: #dbe9f4; }
```

