# 25 · Keyboard Lab

**Phase 09 · Accessibility** &nbsp;|&nbsp; **Level:** Intermediate &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: Tab order, Focus styles, Skip links, tabindex, Escape and focus return &nbsp;|&nbsp; Course material: Topic 47

---

## The problem

The quickest accessibility test there is: put the mouse aside and use the page. Everyone who cannot use a mouse, because of a tremor, an injury, a screen reader or just a broken trackpad, depends on the keyboard. The built-in elements already work. Trouble starts when a page takes that away.

This lab shows the rules in a small page: Tab follows the HTML order, focus is always visible, a skip link jumps past the navigation, a scrolling box can be reached, and a help panel closes with Escape and gives focus back.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-25.svg"><img alt="Flow of Project 25, Keyboard Lab, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-25.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | Finding your way in a dark room by touch: you need a rail to follow, a light that shows where your hand is, and a way back to where you started. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Moving focus on purpose, with tabindex="-1" and focus(), is the tool for single page apps and dialogs: after an action that changes the page, put focus where the user should continue from. Positive tabindex values are almost always a mistake. |

<details>
<summary>Text version of the flow</summary>

1. **Tab moves through the page** (Input): The browser walks the focusable elements in the order they appear in the HTML. (`Tab, Shift+Tab`)
2. **A ring shows where you are** (Work): :focus-visible draws a clear outline on the element that has focus. (`:focus-visible`)
3. **The skip link jumps ahead** (Work): Past the navigation straight into main content, on every page. (`skip link`)
4. **Escape closes, focus returns** (Check): The help panel closes and focus goes back to the button that opened it. (`Escape, focus()`)
5. **Everything can be done without a mouse** (Result): Press the keys yourself and watch where focus goes after each one. (`press, focused`)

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
  <title>Keyboard Lab</title>
  <link rel="stylesheet" href="style.css">
  <script src="keyboard.js" defer></script>
</head>
<body>
  <a class="skip" href="#main">Skip to main content</a>
  <header>
    <h1>Keyboard Lab</h1>
    <nav aria-label="Main">
      <ul>
        <li><a href="#order">Tab order</a></li>
        <li><a href="#tools">Focus tools</a></li>
      </ul>
    </nav>
  </header>

  <main id="main">
    <p>Put your mouse aside. Press Tab to move forward, Shift and Tab to move back, Enter or Space to press a button.</p>

    <section id="order" aria-labelledby="h-order">
      <h2 id="h-order">Tab order</h2>
      <p>Tab follows the order of the HTML, not the picture on screen. A button, a link and a field are all reachable by default.</p>
      <p class="row">
        <button type="button" class="btn" id="btn-a">Button A</button>
        <a href="#order" id="link-b">Link B</a>
        <input type="text" id="field-c" name="c" aria-label="Field C">
      </p>
      <section class="scroller" tabindex="0" aria-label="Scrollable notes">
        <p>This box scrolls. Because it can scroll, it must be focusable, or a keyboard user could never read the lower lines. tabindex="0" puts it in the Tab order, and the arrow keys then scroll it.</p>
        <p>Line two of the notes.</p>
        <p>Line three of the notes.</p>
        <p>Line four of the notes.</p>
        <p>Line five of the notes.</p>
      </section>
    </section>

    <section id="tools" aria-labelledby="h-tools">
      <h2 id="h-tools">Focus tools</h2>
      <div class="disclosure">
        <button type="button" class="btn" id="open-help" data-toggle="help" aria-expanded="false" aria-controls="help">Open help</button>
        <div id="help" class="panel" hidden>
          <p>Press Escape to close this panel. Focus goes back to the button that opened it.</p>
        </div>
      </div>
      <p><button type="button" class="btn" id="jump" data-focus="results-title">Jump to results</button></p>
    </section>

    <section aria-labelledby="results-title">
      <h2 id="results-title" tabindex="-1">Results</h2>
      <p>After you press Jump, keyboard focus moves here, so the next Tab starts from this point.</p>
    </section>
  </main>
</body>
</html>
```

**style.css**

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }

/* The skip link waits off screen and appears when it has focus. */
.skip { position: absolute; left: 0.5rem; top: -4rem; padding: 0.5rem 1rem; background-color: #ffffff; color: #1a1a1a; border: 2px solid #1a1a1a; border-radius: 8px; z-index: 10; }
.skip:focus { top: 0.5rem; }

header { padding: 1rem; background-color: #4a148c; color: #ffffff; }
header h1 { margin: 0 0 0.5rem; }
nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }
nav a { color: #ffffff; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #4a148c; }
a { color: #0b4f9c; }

/* Never remove the focus outline without putting a better one in its place. */
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
header :focus-visible { outline-color: #ffffff; }

.row { display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; }
.btn { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: #4a148c; color: #ffffff; border: 0; border-radius: 8px; cursor: pointer; }
input { font: inherit; padding: 0.4rem 0.6rem; border: 2px solid #4a5560; border-radius: 6px; }
.scroller { height: 5rem; overflow: auto; border: 2px solid #4a5560; border-radius: 8px; padding: 0.5rem 1rem; }
.panel { margin-top: 0.5rem; padding: 0.5rem 1rem; background-color: #f3eaf9; border-radius: 8px; }
[hidden] { display: none; }
```

## What every part does

| Code | What it does |
|---|---|
| `<a class="skip" href="#main">` | The first link on the page. It stays off screen and appears when focused, so a keyboard user can jump past the navigation to the content. |
| `id="main" on <main>` | The target of the skip link. The browser moves focus there when the link is followed. |
| `Tab order = HTML order` | The order of focusable elements is the order they appear in the source. Changing it with CSS only changes the picture, not the keyboard path. |
| `:focus-visible` | Shows the focus ring when the user is navigating by keyboard, and usually not on a mouse click. Never remove it without a replacement. |
| `tabindex="0"` | Puts an element that is not normally focusable into the Tab order. Use it on a scrollable box so the keyboard can scroll it. |
| `tabindex="-1"` | Makes an element focusable by script but keeps it out of the Tab order. Used for the heading that receives focus after Jump. |
| `tabindex="3" (never)` | A positive value forces an element to the front of the Tab order and nearly always creates a mess. Use 0 or -1 only. |
| `aria-expanded` | Tells a screen reader whether the button opened its panel. It is updated on every click and every Escape. |
| `[hidden]` | Hides the panel from sight, from the Tab order and from screen readers at once. The script just flips the attribute. |
| `event.key === "Escape"` | Closes the panel and calls button.focus(), so the user is back where they started rather than at the top of the page. |
| `<section aria-label="Scrollable notes">` | A section with a name becomes a region landmark. A focusable scroll box needs that name, so a screen reader can announce what it has landed on. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 3, 4 and 5 have solutions. Try them first.

## Next

Next: [26 ARIA Widgets](../26-aria-widgets/README.md) builds the widgets HTML does not have, tabs and a menu button, and shows the rules for ARIA.
