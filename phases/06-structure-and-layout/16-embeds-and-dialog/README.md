# 16 · Embeds and Dialog

**Phase 06 · Structure and layout** &nbsp;|&nbsp; **Level:** Intermediate &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: iframe, sandbox, details and summary, dialog, method="dialog" &nbsp;|&nbsp; Course material: Topics 33 to 35

---

## The problem

Three elements that used to need a library: bring in another page, hide and show a block, and show a modal dialog. The browser now does all three, and does them with proper keyboard support and focus handling.

The page uses an iframe with a title and a sandbox, a two-item FAQ with details, and a confirmation dialog. It has one small script, only to open the dialog. Closing, the Escape key, focus and the dimmed backdrop all come from the element.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-16.svg"><img alt="Flow of Project 16, Embeds and Dialog, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-16.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A window, a drawer and a notice on the door: show another room, hide what you do not need yet, and stop everything until someone answers. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | dialog opened with show() is not modal and has no backdrop or inert page. Only showModal() puts it in the top layer. |

<details>
<summary>Text version of the flow</summary>

1. **iframe brings in a document** (Input): The embedded page keeps its own styles and scripts, and sandbox limits what it may do. (`iframe sandbox`)
2. **details hides and shows** (Work): The browser provides the toggle, the arrow and the keyboard support. (`details, summary`)
3. **showModal() opens the dialog** (Work): The rest of the page becomes inert, focus moves into the dialog and a backdrop dims the page. (`dialog.showModal()`)
4. **A form closes it** (Check): A form with method="dialog" closes the dialog and hands its button value to returnValue. (`method="dialog"`)
5. **The page reacts** (Result): The status line says what was chosen, or that the dialog was closed with Escape. (`#result`)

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
  <title>Embeds and Dialog</title>
  <link rel="stylesheet" href="style.css">
  <script src="dialog.js" defer></script>
</head>
<body>
  <header>
    <h1>Embeds and Dialog</h1>
  </header>
  <main>
    <section aria-labelledby="h-frame">
      <h2 id="h-frame">An embedded page</h2>
      <p>An iframe shows another page inside this one. Always give it a title.</p>
      <iframe src="pages/embed.html" title="A small page about iframes" width="600" height="180" loading="lazy" sandbox></iframe>
    </section>

    <section aria-labelledby="h-faq">
      <h2 id="h-faq">Questions</h2>
      <details open>
        <summary>What does details do?</summary>
        <p>It shows or hides content when the summary is clicked, with no script.</p>
      </details>
      <details>
        <summary>Is it keyboard friendly?</summary>
        <p>Yes. Tab to the summary and press Enter or Space.</p>
      </details>
    </section>

    <section aria-labelledby="h-dialog">
      <h2 id="h-dialog">A dialog</h2>
      <button type="button" id="open-dialog" class="btn">Open the dialog</button>
      <p id="result" role="status">No choice made yet.</p>
      <dialog id="dlg" aria-labelledby="dlg-title">
        <h3 id="dlg-title">Delete this note?</h3>
        <p>This cannot be undone.</p>
        <form method="dialog">
          <button type="submit" value="cancel" class="btn">Cancel</button>
          <button type="submit" value="delete" class="btn danger">Delete</button>
        </form>
      </dialog>
    </section>
  </main>
</body>
</html>
```

**style.css**

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #123524; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 44rem; margin: 0 auto; padding: 1rem; }
h2 { color: #123524; }
iframe { max-width: 100%; border: 2px solid #8a97a3; border-radius: 8px; }

details { border: 1px solid #8a97a3; border-radius: 8px; padding: 0.5rem 1rem; margin-bottom: 0.5rem; }
summary { cursor: pointer; font-weight: 600; }

.btn {
  font: inherit; font-weight: 600; padding: 0.6rem 1.1rem;
  background-color: #0b5cad; color: #ffffff;
  border: 0; border-radius: 8px; cursor: pointer;
}
.danger { background-color: #b3261e; }
.btn:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

/* The browser draws the dialog in the top layer, and ::backdrop is the dimmed page behind it. */
dialog { border: 0; border-radius: 12px; padding: 1.5rem; max-width: 24rem; }
dialog::backdrop { background-color: rgba(0, 0, 0, 0.5); }
dialog form { display: flex; gap: 0.75rem; justify-content: flex-end; }
```

## What every part does

| Code | What it does |
|---|---|
| `<iframe src="pages/embed.html">` | Shows another document inside this page. It has its own history, styles and scripts. |
| `title="..."` | Required for accessibility: screen readers announce the frame by its title. |
| `sandbox` | With no value, it applies every restriction: no scripts, no forms, no top-level navigation and a unique origin. Add tokens such as allow-scripts only for what the embedded page truly needs. |
| `loading="lazy"` | The frame loads when it nears the screen. Good for embeds below the fold. |
| `<details open>` | A disclosure widget. The open attribute shows it expanded. The browser adds the arrow and toggles on click, Enter and Space. |
| `<summary>` | The always-visible label of the details. It must be the first child. |
| `<dialog>` | A dialog box. After showModal(), it sits above the page, the rest of the page is inert, focus moves inside and Escape closes it. |
| `<form method="dialog">` | A form whose submit button just closes the dialog and passes its value on. No script is needed for the closing. |
| `dialog.returnValue` | The value of the button that closed the dialog. After Escape it is empty. |
| `aria-labelledby="dlg-title"` | Names the dialog using its heading. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 1, 2 and 4 have solutions. Try them first.

## Next

Next: Phase 7 starts. [17 Contact Form](../../07-forms/17-contact-form/README.md) builds the first form.
