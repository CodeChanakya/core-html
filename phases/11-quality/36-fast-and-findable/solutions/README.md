# Solutions · Project 36 · Fast and Findable

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 2: Different border colour

File: [`ex02.html`](ex02.html) and [`ex02.css`](ex02.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Fast and Findable</title>
  <meta name="description" content="Kettles, teapots and mugs for slow mornings. Free delivery on every order over 40 euros.">
  <link rel="canonical" href="https://example.com/kettle-shop/">
  <meta property="og:title" content="Fast and Findable">
  <meta property="og:description" content="Kettles, teapots and mugs for slow mornings. Free delivery on every order over 40 euros.">
  <meta property="og:type" content="website">
  <meta property="og:image" content="https://example.com/kettle-shop/share.png">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="style.css">
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Store",
    "name": "Kettle Shop",
    "url": "https://example.com/kettle-shop/"
  }
  </script>
  <script src="../report.js" defer></script>
</head>
<body>
  <header>
    <h1>Fast and Findable</h1>
  </header>
  <main>
    <img id="hero" src="../photo-hero.svg" alt="A row of kettles on a shelf" width="600" height="240" fetchpriority="high">
    <p>This page is built to load quickly and to be understood by a search engine. The table lists what its head says.</p>

    <section aria-labelledby="h-rep">
      <h2 id="h-rep">Head report</h2>
      <table>
        <tbody>
          <tr><th scope="row">Title</th><td id="r-title">Checking</td></tr>
          <tr><th scope="row">Description</th><td id="r-desc">Checking</td></tr>
          <tr><th scope="row">Canonical link</th><td id="r-canonical">Checking</td></tr>
          <tr><th scope="row">Open Graph</th><td id="r-og">Checking</td></tr>
          <tr><th scope="row">Structured data</th><td id="r-jsonld">Checking</td></tr>
          <tr><th scope="row">Lazy loaded</th><td id="r-lazy">Checking</td></tr>
          <tr><th scope="row">Images without a size</th><td id="r-unsized">Checking</td></tr>
          <tr><th scope="row">Scripts that block</th><td id="r-blocking">Checking</td></tr>
          <tr><th scope="row">robots.txt</th><td id="r-robots">Checking</td></tr>
          <tr><th scope="row">sitemap.xml</th><td id="r-sitemap">Checking</td></tr>
        </tbody>
      </table>
    </section>

    <section aria-labelledby="h-shop">
      <h2 id="h-shop">The shelf</h2>
      <div class="spacer" aria-hidden="true"></div>
      <ul class="shelf">
        <li><img src="../photo-1.svg" alt="A copper kettle" width="200" height="140" loading="lazy"><span>Copper kettle</span></li>
        <li><img src="../photo-2.svg" alt="A blue teapot" width="200" height="140" loading="lazy"><span>Blue teapot</span></li>
        <li><img src="../photo-3.svg" alt="A set of white mugs" width="200" height="140" loading="lazy"><span>White mugs</span></li>
      </ul>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #00695c; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 44rem; margin: 0 auto; padding: 1rem; }
h2 { color: #00695c; }
img { max-width: 100%; height: auto; display: block; }
#hero { border-radius: 8px; margin-bottom: 1rem; }

table { border-collapse: collapse; width: 100%; }
th, td { text-align: left; padding: 0.4rem 0.6rem; border-bottom: 1px solid #00897b; }
th { width: 45%; font-weight: 600; }

.spacer { height: 70vh; }
.shelf { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr)); gap: 1rem; }
.shelf li { display: grid; gap: 0.25rem; }
.shelf img { border-radius: 6px; background-color: #e0f2f1; }
```

## Exercise 3: A short description

File: [`ex03.html`](ex03.html) and [`ex03.css`](ex03.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Fast and Findable</title>
  <meta name="description" content="Kettles and mugs.">
  <link rel="canonical" href="https://example.com/kettle-shop/">
  <meta property="og:title" content="Fast and Findable">
  <meta property="og:description" content="Kettles, teapots and mugs for slow mornings. Free delivery on every order over 40 euros.">
  <meta property="og:type" content="website">
  <meta property="og:image" content="https://example.com/kettle-shop/share.png">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="style.css">
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Store",
    "name": "Kettle Shop",
    "url": "https://example.com/kettle-shop/"
  }
  </script>
  <script src="../report.js" defer></script>
</head>
<body>
  <header>
    <h1>Fast and Findable</h1>
  </header>
  <main>
    <img id="hero" src="../photo-hero.svg" alt="A row of kettles on a shelf" width="600" height="240" fetchpriority="high">
    <p>This page is built to load quickly and to be understood by a search engine. The table lists what its head says.</p>

    <section aria-labelledby="h-rep">
      <h2 id="h-rep">Head report</h2>
      <table>
        <tbody>
          <tr><th scope="row">Title</th><td id="r-title">Checking</td></tr>
          <tr><th scope="row">Description</th><td id="r-desc">Checking</td></tr>
          <tr><th scope="row">Canonical link</th><td id="r-canonical">Checking</td></tr>
          <tr><th scope="row">Open Graph</th><td id="r-og">Checking</td></tr>
          <tr><th scope="row">Structured data</th><td id="r-jsonld">Checking</td></tr>
          <tr><th scope="row">Lazy loaded</th><td id="r-lazy">Checking</td></tr>
          <tr><th scope="row">Images without a size</th><td id="r-unsized">Checking</td></tr>
          <tr><th scope="row">Scripts that block</th><td id="r-blocking">Checking</td></tr>
          <tr><th scope="row">robots.txt</th><td id="r-robots">Checking</td></tr>
          <tr><th scope="row">sitemap.xml</th><td id="r-sitemap">Checking</td></tr>
        </tbody>
      </table>
    </section>

    <section aria-labelledby="h-shop">
      <h2 id="h-shop">The shelf</h2>
      <div class="spacer" aria-hidden="true"></div>
      <ul class="shelf">
        <li><img src="../photo-1.svg" alt="A copper kettle" width="200" height="140" loading="lazy"><span>Copper kettle</span></li>
        <li><img src="../photo-2.svg" alt="A blue teapot" width="200" height="140" loading="lazy"><span>Blue teapot</span></li>
        <li><img src="../photo-3.svg" alt="A set of white mugs" width="200" height="140" loading="lazy"><span>White mugs</span></li>
      </ul>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #00695c; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 44rem; margin: 0 auto; padding: 1rem; }
h2 { color: #00695c; }
img { max-width: 100%; height: auto; display: block; }
#hero { border-radius: 8px; margin-bottom: 1rem; }

table { border-collapse: collapse; width: 100%; }
th, td { text-align: left; padding: 0.4rem 0.6rem; border-bottom: 1px solid #c4ccd4; }
th { width: 45%; font-weight: 600; }

.spacer { height: 70vh; }
.shelf { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr)); gap: 1rem; }
.shelf li { display: grid; gap: 0.25rem; }
.shelf img { border-radius: 6px; background-color: #e0f2f1; }
```

