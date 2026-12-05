# 11 · Button Kit

**Phase 06 · Structure and layout** &nbsp;|&nbsp; **Level:** Beginner &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: button and its types, Button or link?, States: hover, focus, disabled, aria-label &nbsp;|&nbsp; Course material: Topic 28

---

## The problem

A button looks simple, and it is where many pages go wrong. The rule is short: a button does something on this page, a link goes to another place. Styling a div to look like a button loses the keyboard support and the screen reader role that button gives you for free.

This kit has the usual variants and states, one class that works for both a button and a link, and the three things every button needs: a type, a visible name, and a visible focus ring.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-11.svg"><img alt="Flow of Project 11, Button Kit, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-11.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A set of light switches: each one does a job, shows when it is on or off, and has a clear mark when you reach for it with the keyboard. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | button has implicit ARIA role button, activates on Space and Enter, and takes part in forms. A div with role=button needs all of that added by hand. |

<details>
<summary>Text version of the flow</summary>

1. **Choose button or link** (Input): A control that does something here is a button. One that goes somewhere is a link. (`button, a`)
2. **Give it a type and a name** (Check): type="button" prevents surprise submits, and an icon-only button gets an aria-label. (`type, aria-label`)
3. **One class for every look** (Work): The .btn class works on both elements, with variant classes for color. (`.btn`)
4. **States change the look** (Work): hover, focus-visible, active and disabled each have a rule, so every state is visible. (`:hover, :focus-visible`)
5. **A kit anyone can use** (Result): Works with a mouse, a keyboard and a screen reader. (`browser window`)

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
  <title>Button Kit</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Button Kit</h1>
  <p>Buttons do things; links go places. Tab through this page and watch the focus ring move.</p>

  <h2>Variants</h2>
  <p class="row">
    <button type="button" class="btn primary">Primary</button>
    <button type="button" class="btn secondary">Secondary</button>
    <button type="button" class="btn danger">Delete</button>
    <button type="button" class="btn primary" disabled>Disabled</button>
  </p>

  <h2>A link that looks like a button</h2>
  <p><a class="btn primary" href="#top">Go to the top</a></p>

  <h2>Buttons that need a name</h2>
  <p class="row">
    <button type="button" class="btn secondary icon" aria-label="Close">&times;</button>
    <button type="button" class="btn secondary" aria-pressed="false">Mute</button>
    <button type="reset" class="btn secondary">Reset</button>
  </p>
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
}
h1, h2 { color: #0b3d5c; }
.row { display: flex; gap: 0.75rem; flex-wrap: wrap; align-items: center; }

/* One class for every button-shaped control, whether it is a button or a link. */
.btn {
  display: inline-block;
  font: inherit;
  font-weight: 600;
  padding: 0.6rem 1.1rem;
  border: 2px solid transparent;
  border-radius: 8px;
  text-decoration: none;
  cursor: pointer;
}

.primary { background-color: #0b5cad; color: #ffffff; }
.secondary { background-color: #ffffff; color: #0b3d5c; border-color: #0b3d5c; }
.danger { background-color: #b3261e; color: #ffffff; }
.icon { width: 2.75rem; padding: 0.6rem 0; }

/* States: hover for the mouse, focus-visible for the keyboard, active while pressed. */
.btn:hover { filter: brightness(1.12); }
.btn:active { transform: translateY(1px); }
.btn:focus-visible {
  outline: 3px solid #f5a300;
  outline-offset: 2px;
}

/* A disabled button cannot be clicked or focused. */
.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

## What every part does

| Code | What it does |
|---|---|
| `<button type="button">` | Always write the type. Inside a form, a button with no type is a submit button, which sends the form when someone only meant to click. |
| `type="submit" / "reset"` | submit sends the form and reset clears it. type="button" does nothing by itself, and is what you give to buttons a script will handle. |
| `disabled` | Greys the button out, stops clicks and removes it from the tab order. Use it sparingly: people cannot tell why it is off. |
| `<a class="btn" href="#top">` | A link styled as a button. It still goes somewhere, so it stays an a. Space and Enter work on a button, only Enter works on a link. |
| `aria-label="Close"` | A button that shows only a symbol still needs a name for screen readers. aria-label provides one. |
| `aria-pressed="false"` | Tells assistive tools this is a toggle that is currently off. A script must flip the value when it is pressed. |
| `.btn:hover` | Pseudo-class for the pointer over the element. |
| `.btn:focus-visible` | Applies when the browser shows keyboard focus. Never remove the outline without a replacement, or keyboard users lose their place. |
| `.btn:disabled` | Matches disabled buttons. Disabled controls are exempt from contrast rules, which is why 50 percent opacity is acceptable here. |
| `font: inherit` | Buttons do not inherit the page font by default. This line makes them match the text around them. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 1, 2 and 4 have solutions. Try them first.

## Next

Next: [12 Head and Meta Lab](../12-head-and-meta-lab/README.md) looks at everything the page says about itself.
