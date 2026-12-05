# 26 · ARIA Widgets

**Phase 09 · Accessibility** &nbsp;|&nbsp; **Level:** Advanced &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: role, aria-selected, aria-expanded, Roving tabindex, Menu button &nbsp;|&nbsp; Course material: Topic 48

---

## The problem

HTML has no tabs and no menu. When you build one from ordinary elements, the browser has no idea what it is, so a screen reader cannot tell the user there are three tabs and that the second is selected. ARIA, short for Accessible Rich Internet Applications, is a set of attributes that tell assistive technology what a widget is and what state it is in.

It describes and adds nothing else. A role does not give an element keyboard support; the script does that. This page builds the two patterns that matter most: tabs, with arrow-key movement, and a menu button with Escape and arrow keys.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-26.svg"><img alt="Flow of Project 26, ARIA Widgets, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-26.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | Labels on a machine you built yourself: the labels tell people what each part is, but they do not make the parts work. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | The authoring practices of the W3C describe each pattern in full. Prefer a native element first, a disclosure (button plus hidden list of links) second and a full ARIA widget last. Every widget you build is a keyboard, focus and announcement contract you must keep. |

<details>
<summary>Text version of the flow</summary>

1. **Roles name the parts** (Input): tablist, tab and tabpanel say what the widget is made of. (`role`)
2. **States say how it is right now** (Work): aria-selected and aria-expanded change with every click or key press. (`aria-selected, aria-expanded`)
3. **Script supplies the behaviour** (Work): Arrow keys, Home, End, Escape and the focus changes are all code. ARIA gives none of them. (`keydown`)
4. **Only one tab is in the Tab order** (Check): The selected tab has tabindex 0 and the others -1, so Tab passes the widget once. (`tabindex`)
5. **The same widget for everyone** (Result): Mouse, keyboard and screen reader users get the same states and the same result. (`press, focused`)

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
  <title>ARIA Widgets</title>
  <link rel="stylesheet" href="style.css">
  <script src="widgets.js" defer></script>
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

**style.css**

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

## What every part does

| Code | What it does |
|---|---|
| `role="tablist" / "tab" / "tabpanel"` | Name the three parts of a tab widget, so a screen reader announces "tab, 2 of 3". |
| `aria-selected="true"` | Says which tab is chosen. The script flips it, and the CSS styles the selected tab from it. |
| `aria-controls` | Says which panel a tab or button controls. |
| `aria-labelledby="tab-1"` | Names each panel by its tab. |
| `tabindex="-1" on unselected tabs` | Roving tabindex: only the selected tab is in the Tab order. Tab enters the tab list once; the arrow keys move inside it. |
| `ArrowRight / ArrowLeft / Home / End` | The keys users of a tab list expect. The script wraps from last to first and back. |
| `aria-haspopup="menu"` | Tells a screen reader the button opens a menu. |
| `aria-expanded` | True while the menu is open, false when closed. |
| `role="menu" and role="menuitem"` | An action menu. Not for site navigation: a list of links is simpler and better there. |
| `role="none" on li` | Removes the list-item meaning, so the menu items are direct children of the menu for assistive tools. |
| `Escape returns focus` | Closing with Escape puts focus back on the button, so keyboard users do not lose their place. |
| `role="status"` | A polite live region that announces the choice without moving focus. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 1, 2 and 4 have solutions. Try them first.

## Next

Next: [27 Contrast Checker](../27-contrast-checker/README.md) closes the phase with the last big accessibility topic: can people actually read it?
