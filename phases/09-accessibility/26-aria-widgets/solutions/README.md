# Solutions · Project 26 · ARIA Widgets

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 1: A fourth tab

File: [`ex01.html`](ex01.html) and [`ex01.css`](ex01.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>ARIA Widgets</title>
  <link rel="stylesheet" href="style.css">
  <script src="../widgets.js" defer></script>
</head>
<body>
  <header>
    <h1>ARIA Widgets</h1>
  </header>
  <main>
    <section aria-labelledby="h-tabs">
      <h2 id="h-tabs">Tabs</h2>
      <div role="tablist" aria-label="About this course">
        <button type="button" role="tab" id="tab-1" aria-selected="true" aria-controls="panel-1">Overview</button>
        <button type="button" role="tab" id="tab-2" aria-selected="false" aria-controls="panel-2" tabindex="-1">Install</button>
        <button type="button" role="tab" id="tab-3" aria-selected="false" aria-controls="panel-3" tabindex="-1">Usage</button>
        <button type="button" role="tab" id="tab-4" aria-selected="false" aria-controls="panel-4" tabindex="-1">FAQ</button>
      </div>
      <div role="tabpanel" id="panel-1" aria-labelledby="tab-1" tabindex="0">
        <p>Core HTML is 41 projects, from a page that says hello to an accessible booking form.</p>
      </div>
      <div role="tabpanel" id="panel-2" aria-labelledby="tab-2" tabindex="0" hidden>
        <p>Nothing to install to learn. Open a page in a browser.</p>
      </div>
      <div role="tabpanel" id="panel-3" aria-labelledby="tab-3" tabindex="0" hidden>
        <p>Read the project, open the page, change it, and break it.</p>
      </div>
      <div role="tabpanel" id="panel-4" aria-labelledby="tab-4" tabindex="0" hidden>
        <p>Questions are answered in the course pages. Each project ends with a next step.</p>
      </div>
    </section>

    <section aria-labelledby="h-menu">
      <h2 id="h-menu">Menu button</h2>
      <div class="menu-wrap">
        <button type="button" class="btn" id="menu-btn" aria-haspopup="menu" aria-expanded="false" aria-controls="menu">Actions</button>
        <ul id="menu" role="menu" aria-labelledby="menu-btn" hidden>
          <li role="none"><button type="button" role="menuitem">Copy link</button></li>
          <li role="none"><button type="button" role="menuitem">Rename</button></li>
          <li role="none"><button type="button" role="menuitem">Delete</button></li>
        </ul>
      </div>
      <p id="chosen" role="status">Nothing chosen yet.</p>
    </section>

    <section aria-labelledby="h-rule">
      <h2 id="h-rule">The first rule of ARIA</h2>
      <p>If a native element does the job, use it. A button, a link, a details element and a dialog come with the roles, states and keyboard behaviour built in. ARIA only describes; it never adds behaviour.</p>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #00574b; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #00574b; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
[hidden] { display: none; }

/* Tabs: the state in the HTML (aria-selected) drives the look. */
[role="tablist"] { display: flex; gap: 0.25rem; border-bottom: 2px solid #c4ccd4; }
[role="tab"] { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: transparent; color: #1a1a1a; border: 0; border-bottom: 4px solid transparent; cursor: pointer; }
[role="tab"][aria-selected="true"] { color: #00574b; border-bottom-color: #00574b; }
[role="tabpanel"] { padding: 0.5rem 0; }

/* Menu button */
.menu-wrap { position: relative; display: inline-block; }
.btn { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: #00574b; color: #ffffff; border: 0; border-radius: 8px; cursor: pointer; }
[role="menu"] { position: absolute; top: calc(100% + 0.25rem); left: 0; min-width: 10rem; margin: 0; padding: 0.25rem; list-style: none; background-color: #ffffff; border: 2px solid #4a5560; border-radius: 8px; z-index: 5; }
[role="menuitem"] { display: block; width: 100%; font: inherit; text-align: left; padding: 0.4rem 0.75rem; background-color: transparent; color: #1a1a1a; border: 0; border-radius: 4px; cursor: pointer; }
[role="menuitem"]:hover, [role="menuitem"]:focus { background-color: #e0f2ef; }
```

## Exercise 2: A stronger selected tab

File: [`ex02.html`](ex02.html) and [`ex02.css`](ex02.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>ARIA Widgets</title>
  <link rel="stylesheet" href="style.css">
  <script src="../widgets.js" defer></script>
</head>
<body>
  <header>
    <h1>ARIA Widgets</h1>
  </header>
  <main>
    <section aria-labelledby="h-tabs">
      <h2 id="h-tabs">Tabs</h2>
      <div role="tablist" aria-label="About this course">
        <button type="button" role="tab" id="tab-1" aria-selected="true" aria-controls="panel-1">Overview</button>
        <button type="button" role="tab" id="tab-2" aria-selected="false" aria-controls="panel-2" tabindex="-1">Install</button>
        <button type="button" role="tab" id="tab-3" aria-selected="false" aria-controls="panel-3" tabindex="-1">Usage</button>
      </div>
      <div role="tabpanel" id="panel-1" aria-labelledby="tab-1" tabindex="0">
        <p>Core HTML is 41 projects, from a page that says hello to an accessible booking form.</p>
      </div>
      <div role="tabpanel" id="panel-2" aria-labelledby="tab-2" tabindex="0" hidden>
        <p>Nothing to install to learn. Open a page in a browser.</p>
      </div>
      <div role="tabpanel" id="panel-3" aria-labelledby="tab-3" tabindex="0" hidden>
        <p>Read the project, open the page, change it, and break it.</p>
      </div>
    </section>

    <section aria-labelledby="h-menu">
      <h2 id="h-menu">Menu button</h2>
      <div class="menu-wrap">
        <button type="button" class="btn" id="menu-btn" aria-haspopup="menu" aria-expanded="false" aria-controls="menu">Actions</button>
        <ul id="menu" role="menu" aria-labelledby="menu-btn" hidden>
          <li role="none"><button type="button" role="menuitem">Copy link</button></li>
          <li role="none"><button type="button" role="menuitem">Rename</button></li>
          <li role="none"><button type="button" role="menuitem">Delete</button></li>
        </ul>
      </div>
      <p id="chosen" role="status">Nothing chosen yet.</p>
    </section>

    <section aria-labelledby="h-rule">
      <h2 id="h-rule">The first rule of ARIA</h2>
      <p>If a native element does the job, use it. A button, a link, a details element and a dialog come with the roles, states and keyboard behaviour built in. ARIA only describes; it never adds behaviour.</p>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #00574b; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #00574b; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
[hidden] { display: none; }

/* Tabs: the state in the HTML (aria-selected) drives the look. */
[role="tablist"] { display: flex; gap: 0.25rem; border-bottom: 2px solid #c4ccd4; }
[role="tab"] { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: transparent; color: #1a1a1a; border: 0; border-bottom: 4px solid transparent; cursor: pointer; }
[role="tab"][aria-selected="true"] { color: #7a2e00; border-bottom: 6px solid #d84315; }
[role="tabpanel"] { padding: 0.5rem 0; }

/* Menu button */
.menu-wrap { position: relative; display: inline-block; }
.btn { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: #00574b; color: #ffffff; border: 0; border-radius: 8px; cursor: pointer; }
[role="menu"] { position: absolute; top: calc(100% + 0.25rem); left: 0; min-width: 10rem; margin: 0; padding: 0.25rem; list-style: none; background-color: #ffffff; border: 2px solid #4a5560; border-radius: 8px; z-index: 5; }
[role="menuitem"] { display: block; width: 100%; font: inherit; text-align: left; padding: 0.4rem 0.75rem; background-color: transparent; color: #1a1a1a; border: 0; border-radius: 4px; cursor: pointer; }
[role="menuitem"]:hover, [role="menuitem"]:focus { background-color: #e0f2ef; }
```

## Exercise 4: A fourth menu item

File: [`ex04.html`](ex04.html) and [`ex04.css`](ex04.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>ARIA Widgets</title>
  <link rel="stylesheet" href="style.css">
  <script src="../widgets.js" defer></script>
</head>
<body>
  <header>
    <h1>ARIA Widgets</h1>
  </header>
  <main>
    <section aria-labelledby="h-tabs">
      <h2 id="h-tabs">Tabs</h2>
      <div role="tablist" aria-label="About this course">
        <button type="button" role="tab" id="tab-1" aria-selected="true" aria-controls="panel-1">Overview</button>
        <button type="button" role="tab" id="tab-2" aria-selected="false" aria-controls="panel-2" tabindex="-1">Install</button>
        <button type="button" role="tab" id="tab-3" aria-selected="false" aria-controls="panel-3" tabindex="-1">Usage</button>
      </div>
      <div role="tabpanel" id="panel-1" aria-labelledby="tab-1" tabindex="0">
        <p>Core HTML is 41 projects, from a page that says hello to an accessible booking form.</p>
      </div>
      <div role="tabpanel" id="panel-2" aria-labelledby="tab-2" tabindex="0" hidden>
        <p>Nothing to install to learn. Open a page in a browser.</p>
      </div>
      <div role="tabpanel" id="panel-3" aria-labelledby="tab-3" tabindex="0" hidden>
        <p>Read the project, open the page, change it, and break it.</p>
      </div>
    </section>

    <section aria-labelledby="h-menu">
      <h2 id="h-menu">Menu button</h2>
      <div class="menu-wrap">
        <button type="button" class="btn" id="menu-btn" aria-haspopup="menu" aria-expanded="false" aria-controls="menu">Actions</button>
        <ul id="menu" role="menu" aria-labelledby="menu-btn" hidden>
          <li role="none"><button type="button" role="menuitem">Copy link</button></li>
          <li role="none"><button type="button" role="menuitem">Rename</button></li>
          <li role="none"><button type="button" role="menuitem">Delete</button></li>
          <li role="none"><button type="button" role="menuitem">Share</button></li>
        </ul>
      </div>
      <p id="chosen" role="status">Nothing chosen yet.</p>
    </section>

    <section aria-labelledby="h-rule">
      <h2 id="h-rule">The first rule of ARIA</h2>
      <p>If a native element does the job, use it. A button, a link, a details element and a dialog come with the roles, states and keyboard behaviour built in. ARIA only describes; it never adds behaviour.</p>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #00574b; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #00574b; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
[hidden] { display: none; }

/* Tabs: the state in the HTML (aria-selected) drives the look. */
[role="tablist"] { display: flex; gap: 0.25rem; border-bottom: 2px solid #c4ccd4; }
[role="tab"] { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: transparent; color: #1a1a1a; border: 0; border-bottom: 4px solid transparent; cursor: pointer; }
[role="tab"][aria-selected="true"] { color: #00574b; border-bottom-color: #00574b; }
[role="tabpanel"] { padding: 0.5rem 0; }

/* Menu button */
.menu-wrap { position: relative; display: inline-block; }
.btn { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: #00574b; color: #ffffff; border: 0; border-radius: 8px; cursor: pointer; }
[role="menu"] { position: absolute; top: calc(100% + 0.25rem); left: 0; min-width: 10rem; margin: 0; padding: 0.25rem; list-style: none; background-color: #ffffff; border: 2px solid #4a5560; border-radius: 8px; z-index: 5; }
[role="menuitem"] { display: block; width: 100%; font: inherit; text-align: left; padding: 0.4rem 0.75rem; background-color: transparent; color: #1a1a1a; border: 0; border-radius: 4px; cursor: pointer; }
[role="menuitem"]:hover, [role="menuitem"]:focus { background-color: #e0f2ef; }
```

