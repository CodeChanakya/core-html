# 12 · Head and Meta Lab

**Phase 06 · Structure and layout** &nbsp;|&nbsp; **Level:** Intermediate &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: meta tags, viewport, Description, Favicon, Open Graph, canonical &nbsp;|&nbsp; Course material: Topic 29

---

## The problem

Everything in the head is invisible on the page and visible everywhere else: on the tab, in a search result, in a chat preview, on a phone. A page with a bare head works. A page with a good head is found, shared and shown properly.

This project is a page that lists its own head, so the source and the table can be read side by side. It uses real items you will want on every page, in a sensible order.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-12.svg"><img alt="Flow of Project 12, Head and Meta Lab, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-12.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | The label on the box: nobody sees it while the page is open, but everyone reads it before they open it, in tabs, search results and shared links. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Browsers stop looking for charset after the first 1024 bytes, so a long head can silently break it. Meta tags are advisory: search engines may rewrite your title and description. |

<details>
<summary>Text version of the flow</summary>

1. **The head holds information, not content** (Input): None of it is drawn in the page. It is read by the browser, search engines and chat apps. (`<head>`)
2. **Charset first, viewport second** (Check): The browser needs to know how to decode the file, and how wide the screen is, before it lays out the page. (`charset, viewport`)
3. **Describe the page for search** (Work): A unique title and a short description say what this page is, and a canonical link says where it lives. (`title, description`)
4. **Describe it for sharing** (Work): Open Graph tags build the preview card when a link is pasted into a chat. (`og:*`)
5. **Tab, results and preview** (Result): The favicon on the tab, the title in the list, and a card when the link is shared. (`around the page`)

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

## The code

**index.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Head and Meta Lab | Core HTML</title>
  <meta name="description" content="A page that explains its own head: the title, the description, the icon and the tags that control how the page is shared.">
  <meta name="author" content="CodeChanakya">
  <meta name="theme-color" content="#0b3d5c">
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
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

**style.css**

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

## What every part does

| Code | What it does |
|---|---|
| `<meta charset="utf-8">` | First element in the head. Within the first 1024 bytes, so the browser can decode the rest correctly. |
| `<meta name="viewport" content="width=device-width, initial-scale=1">` | Without it, phones pretend the screen is about 980 pixels wide and shrink the page. With it, the page uses the real width. Never add user-scalable=no: it stops people zooming. |
| `<title>` | Keep it unique per page and under about 60 characters, with the page first and the site name after a bar. |
| `<meta name="description">` | One or two sentences, around 150 characters. Search engines may use it under the title. It is not shown on the page. |
| `<meta name="theme-color">` | A hint for the browser toolbar color on supporting phones. |
| `<link rel="icon" href="favicon.svg" type="image/svg+xml">` | The tab icon. An SVG scales to any size. The browser shows a broken tab icon if the file is missing. |
| `<link rel="canonical">` | Names the preferred address of this page, so search engines do not count the same page under many addresses. |
| `property="og:title"` | Open Graph tags. Chat apps and social sites read them to build the preview card when someone shares your link. |
| `name="twitter:card"` | Picks the style of preview card for sites that follow that convention. |
| `<link rel="stylesheet">` | Links the style sheet. It comes after the meta items, because those matter earliest. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 1 and 2 have solutions. Try them first.

## Next

Next: [13 Layout Lab](../13-layout-lab/README.md) arranges content with float, flexbox and grid.
