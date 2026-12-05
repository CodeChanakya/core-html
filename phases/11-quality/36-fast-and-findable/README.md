# 36 · Fast and Findable

**Phase 11 · Quality and finishing** &nbsp;|&nbsp; **Level:** Advanced &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: Lazy loading, Image size, defer, Meta description, Open Graph, JSON-LD, robots.txt, sitemap.xml &nbsp;|&nbsp; Course material: Topic 58

---

## The problem

A page can be correct and still be slow, or invisible to the people searching for it. Two groups need your help: the browser, which has to download and draw the page, and the search engine, which has to work out what the page is about.

This page is built the fast way (a sized hero image first, later images that wait until they are near, a script that does not block) and the findable way (a description, a canonical link, Open Graph tags, structured data, robots.txt and sitemap.xml). A report table reads the head of the page and shows each item as a fact.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-36.svg"><img alt="Flow of Project 36, Fast and Findable, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-36.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A shop window and a street directory: the window must load quickly for the passer-by, and the directory entry must say what the shop sells. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Page speed is measured in Largest Contentful Paint, Interaction to Next Paint and Cumulative Layout Shift. Sized images and a non-blocking script improve two of the three without any other change. |

<details>
<summary>Text version of the flow</summary>

1. **The browser downloads the page** (Input): The head arrives first and says what else is needed. (`link, script`)
2. **It reserves space and defers work** (Work): Sized images hold their place. A deferred script waits until the page is read. (`width, height, defer`)
3. **It fetches later images late** (Work): Images far below the screen wait until the reader scrolls near. (`loading="lazy"`)
4. **A crawler reads the head** (Check): Description, canonical link, Open Graph tags and JSON-LD say what the page is. (`meta, link, ld+json`)
5. **The report shows each fact** (Result): One row per item, in words. Files like robots.txt are asked for from the server. (`table, fetch`)

</details>

## Read in this order

| Step | File | What to look for |
|---|---|---|
| 1 | [`index.html`](index.html) | The page. Read it top to bottom; the notes below explain every line. |
| 2 | [`style.css`](style.css) | The styles. Short on purpose; each rule has a comment. |

## What you will see

<p align="center"><img alt="How the page looks when it first opens" src="preview.png" width="640"></p>

## Run it

Nothing to install. Open `index.html` in any browser: double-click the file, or drag it onto a browser window. Edit it in any text editor, save, and reload the tab.

> **This project needs a local web server.** The page asks the server for robots.txt and sitemap.xml, and browsers will not fetch files from a double-clicked page. Open a terminal in the repository folder, run `python3 -m http.server 8080`, and open `http://localhost:8080/phases/11-quality/36-fast-and-findable/index.html`. (In VS Code, the Live Server extension does the same.) Without it the last two rows say "Could not check".

## The code

**index.html**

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
  <script src="report.js" defer></script>
</head>
<body>
  <header>
    <h1>Fast and Findable</h1>
  </header>
  <main>
    <img id="hero" src="photo-hero.svg" alt="A row of kettles on a shelf" width="600" height="240" fetchpriority="high">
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
        <li><img src="photo-1.svg" alt="A copper kettle" width="200" height="140" loading="lazy"><span>Copper kettle</span></li>
        <li><img src="photo-2.svg" alt="A blue teapot" width="200" height="140" loading="lazy"><span>Blue teapot</span></li>
        <li><img src="photo-3.svg" alt="A set of white mugs" width="200" height="140" loading="lazy"><span>White mugs</span></li>
      </ul>
    </section>
  </main>
</body>
</html>
```

**style.css**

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

## What every part does

| Code | What it does |
|---|---|
| `<meta name="description">` | The text a search engine often shows under the page title. Aim for about 50 to 160 characters. |
| `<link rel="canonical">` | Names the one true address of the page, so copies and tracking links do not split its ranking. |
| `<meta property="og:...">` | Open Graph tags decide how the page looks when its link is shared in a chat or a post. |
| `<script type="application/ld+json">` | Structured data in JSON-LD form. It is data for machines and is never run. It tells a search engine what kind of thing the page is. |
| `width and height on <img>` | Lets the browser reserve the space before the image arrives, so the page does not jump when it loads. |
| `loading="lazy"` | Tells the browser to fetch an image only when it is near the screen. Do not use it for the first image people see. |
| `fetchpriority="high"` | Marks the hero image as the most important download. |
| `<script defer>` | Downloads while the page is read and runs afterwards, so it does not block drawing. |
| `<link rel="preconnect">` | Opens the connection to another site early, so a later request from there starts faster. |
| `robots.txt` | A file at the root of a site that tells crawlers what they may visit and where the sitemap is. |
| `sitemap.xml` | A list of the pages of a site for search engines to find. |
| `document.currentScript.src` | The address of the running script. Files next to it are found from there, wherever the page is. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 2 and 3 have solutions. Try them first.

## Next

Next: [37 Portfolio Site](../../12-capstones/37-portfolio-site/README.md) starts the capstones: five complete pages that use everything so far.
