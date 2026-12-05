# 30 · Popover Help

**Phase 10 · Web APIs** &nbsp;|&nbsp; **Level:** Intermediate &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: popover, popovertarget, Light dismiss, Top layer &nbsp;|&nbsp; Course material: Topic 52

---

## The problem

Help bubbles, menus and notices used to need a script that opened them, closed them, handled Escape, handled clicks outside and gave focus back, and every site wrote it slightly differently and slightly wrong. The popover attribute moves all of that into the browser.

This page has two help bubbles that close on Escape or on a click elsewhere, and a notice that stays open until its Close button is pressed. There is not a line of JavaScript.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-30.svg"><img alt="Flow of Project 30, Popover Help, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-30.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A shop assistant who knows when to speak and when to step back: they appear when called, leave when you move away, and take you back to where you were. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | A popover is not a modal. The page behind stays interactive, and nothing traps focus. For something the user must answer before going on, use dialog with showModal(), which blocks the page and traps focus. |

<details>
<summary>Text version of the flow</summary>

1. **A button points at a popover** (Input): popovertarget holds the id of the element to open. That is the whole wiring. (`popovertarget`)
2. **The browser opens it in the top layer** (Work): Above everything, regardless of z-index or overflow on its parents. (`popover, top layer`)
3. **Light dismiss closes it** (Work): Escape, or a click elsewhere, closes an auto popover. Opening another closes it too. (`auto`)
4. **Focus goes back to the button** (Check): The user stays where they were. No script, no lost place. (`focus return`)
5. **A manual popover stays** (Result): The notice stays until the Close button, which uses popovertargetaction="hide". (`popover="manual"`)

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
  <title>Popover Help</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Popover Help</h1>
  </header>
  <main>
    <p>Help bubbles with no JavaScript. The browser opens them, closes them, handles Escape and returns focus.</p>

    <section aria-labelledby="h-auto">
      <h2 id="h-auto">Help bubbles</h2>
      <p>These close on Escape, or when you click anywhere else. Opening one closes the other.</p>
      <p>
        <button type="button" class="btn" id="b-html" popovertarget="tip-html">What is HTML?</button>
      </p>
      <div id="tip-html" popover>
        <h3>HTML</h3>
        <p>The language that gives a web page its structure: headings, paragraphs, links, images and forms.</p>
      </div>
      <p>
        <button type="button" class="btn" id="b-css" popovertarget="tip-css">What is CSS?</button>
      </p>
      <div id="tip-css" popover>
        <h3>CSS</h3>
        <p>The language that says how that structure looks: colors, sizes, spacing and layout.</p>
      </div>
    </section>

    <section aria-labelledby="h-manual">
      <h2 id="h-manual">A notice that stays</h2>
      <p>This one stays open until you close it, even if you click elsewhere.</p>
      <p>
        <button type="button" class="btn" id="b-notice" popovertarget="notice">Show notice</button>
      </p>
      <div id="notice" popover="manual">
        <h3>New in this version</h3>
        <p>Every project now has a Fix It exercise.</p>
        <button type="button" class="btn" id="b-close" popovertarget="notice" popovertargetaction="hide">Close</button>
      </div>
    </section>
  </main>
</body>
</html>
```

**style.css**

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #6a1b9a; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #6a1b9a; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

.btn { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: #6a1b9a; color: #ffffff; border: 0; border-radius: 8px; cursor: pointer; }

/* A popover is hidden until it is open. When open it sits in the top layer, above everything else. */
[popover] { max-width: 20rem; padding: 1rem 1.25rem; color: #1a1a1a; background-color: #ffffff; border: 2px solid #6a1b9a; border-radius: 12px; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25); }
[popover] h3 { margin: 0 0 0.25rem; color: #6a1b9a; }
[popover] p { margin: 0 0 0.5rem; }
[popover]:popover-open { animation: pop 150ms ease-out; }
#notice::backdrop { background-color: rgba(0, 0, 0, 0.2); }

@keyframes pop { from { opacity: 0; transform: scale(0.96); } to { opacity: 1; transform: scale(1); } }
@media (prefers-reduced-motion: reduce) { [popover]:popover-open { animation: none; } }
```

## What every part does

| Code | What it does |
|---|---|
| `<div popover>` | The element is hidden until opened. When open it is drawn in the top layer, above all other content, no matter its z-index or its parents. |
| `popovertarget="tip-html"` | On a button: toggles the popover with that id. The browser also tells a screen reader the button is expanded or collapsed. |
| `popover (auto)` | Light dismiss: Escape closes it, a click outside closes it, and opening another auto popover closes this one. |
| `popover="manual"` | No light dismiss. It stays open until something closes it, here the Close button. |
| `popovertargetaction="hide"` | Says what the button does: show, hide or toggle (the default). |
| `:popover-open` | A pseudo-class that matches a popover while it is open. Use it for open-only styling and animation. |
| `::backdrop` | The layer behind a popover in the top layer. Here the notice dims the page slightly. |
| `Focus returns on close` | When a popover closes, focus goes back to the button that opened it. No script is needed to keep the place. |
| `prefers-reduced-motion` | People who ask for less movement get no animation. A fade or a small scale is still motion. |
| `Not a dialog` | A popover is not modal: the page behind stays usable. Use dialog with showModal() when the user must answer first. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 2, 3 and 4 have solutions. Try them first.

## Next

Next: [31 Notes with Storage](../31-notes-with-storage/README.md) keeps what you type after the page is closed.
