# Solutions · Project 40 · Documentation Site

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 3: A different current page colour

File: [`ex03.html`](ex03.html) and [`ex03.css`](ex03.css)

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
          <li><a href="../index.html" aria-current="page">Home</a></li>
          <li><a href="../pages/install.html">Install</a></li>
          <li><a href="../pages/usage.html">Usage</a></li>
          <li><a href="../pages/trouble.html">Troubleshooting</a></li>
      </ul>
    </nav>
    <main id="content">
      <h1>Tidy, a folder cleaner</h1>
      <p>Tidy sorts a messy folder into tidy ones by file type. It never deletes anything and it can undo its last run.</p>
      <h2 id="quick">Quick start</h2>
      <pre tabindex="0"><code>tidy ~/Downloads --dry-run
tidy ~/Downloads</code></pre>
      <p>The first command only shows what would move. The second does it. Read <a href="../pages/install.html">Install</a> first if the command is not found.</p>

      <nav aria-label="Pages" class="pager">
        <span></span>
        <a rel="next" href="../pages/install.html">Next: Install</a>
      </nav>
    </main>
  </div>
  <footer>
    <p>Tidy is a made-up tool used to teach page building.</p>
  </footer>
</body>
</html>
```

Styles:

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
.side a[aria-current="page"] { background-color: #1b6b3a; color: #ffffff; font-weight: 600; }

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

## Exercise 4: A longer quick start

File: [`ex04.html`](ex04.html) and [`ex04.css`](ex04.css)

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
          <li><a href="../index.html" aria-current="page">Home</a></li>
          <li><a href="../pages/install.html">Install</a></li>
          <li><a href="../pages/usage.html">Usage</a></li>
          <li><a href="../pages/trouble.html">Troubleshooting</a></li>
      </ul>
    </nav>
    <main id="content">
      <h1>Tidy, a folder cleaner</h1>
      <p>Tidy sorts a messy folder into tidy ones by file type. It never deletes anything and it can undo its last run.</p>
      <h2 id="quick">Quick start</h2>
      <pre tabindex="0"><code>tidy ~/Downloads --dry-run
tidy ~/Downloads
tidy ~/Downloads --undo
tidy ~/Downloads --by-date</code></pre>
      <p>The first command only shows what would move. The second does it. Read <a href="../pages/install.html">Install</a> first if the command is not found.</p>

      <nav aria-label="Pages" class="pager">
        <span></span>
        <a rel="next" href="../pages/install.html">Next: Install</a>
      </nav>
    </main>
  </div>
  <footer>
    <p>Tidy is a made-up tool used to teach page building.</p>
  </footer>
</body>
</html>
```

Styles:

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

