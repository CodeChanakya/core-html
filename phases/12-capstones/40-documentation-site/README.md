# 40 · Documentation Site

**Phase 12 · Capstones** &nbsp;|&nbsp; **Level:** Capstone &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: Capstone, Multi-page site, Navigation, Breadcrumbs, Code blocks, aria-current &nbsp;|&nbsp; Course material: Capstone

---

## The problem

Documentation is a site, not a page: several pages that share a layout, tell the reader where they are, and let them move forward and back. The reader came with a question and wants the answer fast, so structure matters more here than decoration.

Build a four-page site for a made-up tool. Every page has the same header, the same side navigation with the current page marked, and previous and next links. The Usage page adds a table of contents, a table of options and code blocks.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-40.svg"><img alt="Flow of Project 40, Documentation Site, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-40.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A guidebook with tabs: every page has the same margin and the same tabs, a finger marks where you are, and the bottom of each page points to the next. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | A large documentation site is made by a static site generator. It is a build step with templates, but its output is the same plain HTML you wrote here, so everything you learned about structure still decides how good it is. |

<details>
<summary>Text version of the flow</summary>

1. **A reader arrives with a question** (Input): Often from a search engine, on any page, not the home page. (`title, h1`)
2. **The layout tells them where they are** (Work): Side navigation with the current page marked, and a breadcrumb. (`aria-current, breadcrumb`)
3. **They jump to the answer** (Work): A table of contents links to the headings, and the target is highlighted. (`ids, :target`)
4. **Every link must lead somewhere** (Check): Click every link and every table-of-contents entry. A dead one leads nowhere. (`links`)
5. **They move on with previous and next** (Result): Each page ends with a way forward and back. (`rel="prev", rel="next"`)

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
  <title>Tidy, a folder cleaner | Tidy docs</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <a class="skip" href="#content">Skip to content</a>
  <header class="top">
    <p class="brand">Tidy docs</p>
  </header>
  <div class="layout">
    <nav aria-label="Documentation" class="side">
      <ul>
          <li><a href="index.html" aria-current="page">Home</a></li>
          <li><a href="pages/install.html">Install</a></li>
          <li><a href="pages/usage.html">Usage</a></li>
          <li><a href="pages/trouble.html">Troubleshooting</a></li>
      </ul>
    </nav>
    <main id="content">
      <h1>Tidy, a folder cleaner</h1>
      <p>Tidy sorts a messy folder into tidy ones by file type. It never deletes anything and it can undo its last run.</p>
      <h2 id="quick">Quick start</h2>
      <pre tabindex="0"><code>tidy ~/Downloads --dry-run
tidy ~/Downloads</code></pre>
      <p>The first command only shows what would move. The second does it. Read <a href="pages/install.html">Install</a> first if the command is not found.</p>

      <nav aria-label="Pages" class="pager">
        <span></span>
        <a rel="next" href="pages/install.html">Next: Install</a>
      </nav>
    </main>
  </div>
  <footer>
    <p>Tidy is a made-up tool used to teach page building.</p>
  </footer>
</body>
</html>
```

**style.css**

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.6; }
a { color: #0b5cad; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
code { font-family: ui-monospace, Consolas, monospace; background-color: #eef1f4; padding: 0.1rem 0.3rem; border-radius: 4px; }
pre { background-color: #14213d; color: #f1f4f8; padding: 0.75rem 1rem; border-radius: 8px; overflow-x: auto; }
pre code { background: none; padding: 0; color: inherit; }
.skip { position: absolute; left: 0.5rem; top: -4rem; background-color: #ffffff; color: #1a1a1a; padding: 0.5rem 1rem; border: 2px solid #1a1a1a; z-index: 10; }
.skip:focus { top: 0.5rem; }

.top { padding: 0.75rem 1rem; background-color: #14213d; }
.brand { margin: 0; color: #ffffff; font-weight: 800; font-size: 1.25rem; }
.layout { display: grid; grid-template-columns: 1fr; gap: 1rem; max-width: 60rem; margin: 0 auto; padding: 1rem; }
@media (min-width: 700px) { .layout { grid-template-columns: 13rem 1fr; align-items: start; } }

.side ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 0.25rem; }
@media (min-width: 700px) { .side ul { flex-direction: column; } }
.side a { display: block; padding: 0.4rem 0.75rem; border-radius: 6px; color: #14213d; text-decoration: none; }
.side a:hover { background-color: #eef1f4; }
.side a[aria-current="page"] { background-color: #14213d; color: #ffffff; font-weight: 600; }

main { min-width: 0; }
h1 { margin-top: 0; }
h2 { margin-top: 2rem; scroll-margin-top: 1rem; }
.crumbs ol { display: flex; flex-wrap: wrap; list-style: none; padding: 0; margin: 0 0 1rem; gap: 0.5rem; }
.crumbs li + li::before { content: "/"; margin-right: 0.5rem; color: #4a5560; }
.toc { border: 1px solid #c4ccd4; border-radius: 8px; padding: 0.5rem 1rem; margin-bottom: 1rem; }
.toc-title { margin: 0; font-weight: 700; }
.toc ul { margin: 0.25rem 0; padding-left: 1.25rem; }
:target { background-color: #fff6d6; }

.scroll { overflow-x: auto; }
table { border-collapse: collapse; width: 100%; min-width: 28rem; }
caption { text-align: left; font-weight: 600; padding-bottom: 0.5rem; }
th, td { text-align: left; padding: 0.4rem 0.6rem; border-bottom: 1px solid #c4ccd4; }
thead th { background-color: #eef1f4; }
.pager { display: flex; justify-content: space-between; gap: 1rem; margin-top: 2.5rem; padding-top: 1rem; border-top: 1px solid #c4ccd4; }
footer { padding: 1.5rem 1rem; text-align: center; background-color: #eef1f4; }
footer p { margin: 0; }
```

## What every part does

| Code | What it does |
|---|---|
| `<nav aria-label="Documentation">` | The side navigation. The label tells a screen reader user which of the three navigations on the page this is. |
| `aria-current="page"` | Marks the link to the page you are on. A screen reader says "current page", and the CSS uses the attribute to style it, so the two cannot disagree. |
| `<nav aria-label="Breadcrumb"> with <ol>` | An ordered list of where you are: Home, then this page. The last item is text, not a link. |
| `<nav aria-label="On this page">` | A table of contents made of links to the ids of the headings below. |
| `:target` | The element a link jumped to. A light background shows the reader where they landed. |
| `scroll-margin-top` | Keeps a heading clear of the top edge after a jump. |
| `<pre tabindex="0"><code>` | A code block. pre keeps the line breaks, code says it is code, and tabindex lets a keyboard user scroll a wide line. |
| `<div class="scroll" tabindex="0">` | A table that is wider than a phone scrolls inside its own box instead of widening the page. |
| `rel="prev" and rel="next"` | Tell browsers and search engines which pages come before and after this one. |
| `grid-template-columns: 13rem 1fr` | A narrow side column and a wide content column from 700 pixels up. On a phone the navigation sits above the content. |
| `min-width: 0 on main` | Lets the content shrink inside the grid, so a wide code block scrolls and does not stretch the page. |
| `href="../index.html"` | Pages in the pages folder go up one folder to find the home page and the stylesheet. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 3 and 4 have solutions. Try them first.

## Next

Next: [41 Accessible Booking Form](../41-accessible-booking-form/README.md) is the last capstone: a form that works for everyone, and says so clearly when it does not.
