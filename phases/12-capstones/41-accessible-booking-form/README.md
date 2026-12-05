# 41 · Accessible Booking Form

**Phase 12 · Capstones** &nbsp;|&nbsp; **Level:** Capstone &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: Capstone, Error summary, aria-invalid, aria-describedby, fieldset, Focus management &nbsp;|&nbsp; Course material: Capstone

---

## The problem

The last capstone is the one that decides whether a page is usable: a form, where something can go wrong and the person has to be told what and how to fix it. A form that works for everyone has labels, groups, hints, errors that are announced, and focus that goes where the person needs it.

Build a booking form for a made-up restaurant. Turn off the browser's pop-up bubbles and show your own: an error summary at the top that takes focus, a message beside each wrong field and links that jump to the field. Group related controls with fieldset and legend, tie hints to fields with aria-describedby and write every message so it says what to do.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-41.svg"><img alt="Flow of Project 41, Accessible Booking Form, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-41.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A helpful clerk at a desk: when a form comes back wrong, the clerk reads out every problem, hands the form back at the first one and does not shout while you fix it. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Server-side checks are required in a real form, because the browser can be bypassed. The messages and the structure you built here stay the same, and the server fills the same summary. |

<details>
<summary>Text version of the flow</summary>

1. **The person fills the form** (Input): With keyboard, touch, mouse or a screen reader. Labels, hints and groups tell them what is asked. (`label, fieldset, hint`)
2. **The script reads the rules in the HTML** (Work): checkValidity says which fields fail, with no second copy of the rules. (`required, type, min, max`)
3. **Problems are told in three places** (Check): A summary that takes focus, a message by each field and aria-invalid on the field. (`summary, aria-invalid`)
4. **The person fixes them** (Work): Summary links jump to fields, and a message clears as soon as the person starts to type. (`links, input event`)
5. **A good form reaches the echo page** (Result): Every field name and value appears, as text. (`pages/echo.html`)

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
  <title>Book a table | Old Mill Kitchen</title>
  <link rel="stylesheet" href="style.css">
  <script src="booking.js" defer></script>
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="top">
    <p class="brand">Old Mill Kitchen</p>
  </header>
  <main id="main">
    <h1>Book a table</h1>
    <p>Fields marked with an asterisk (*) are required.</p>

    <div id="summary" class="summary" role="alert" tabindex="-1" hidden>
      <h2>There is a problem</h2>
      <ul></ul>
    </div>

    <form id="booking" action="pages/echo.html" method="get" novalidate>
      <fieldset>
        <legend>Your details</legend>
        <p>
          <label for="name">Full name *</label>
          <input type="text" id="name" name="name" autocomplete="name" required data-error="Enter your full name." aria-describedby="name-error">
          <span class="error" id="name-error"></span>
        </p>
        <p>
          <label for="email">Email address *</label>
          <input type="email" id="email" name="email" autocomplete="email" required data-error="Enter an email address, such as name@example.com." aria-describedby="email-hint email-error">
          <span class="hint" id="email-hint">We send the confirmation here.</span>
          <span class="error" id="email-error"></span>
        </p>
        <p>
          <label for="phone">Phone number</label>
          <input type="tel" id="phone" name="phone" autocomplete="tel" aria-describedby="phone-hint">
          <span class="hint" id="phone-hint">Optional. Only used if we must reach you on the day.</span>
        </p>
      </fieldset>

      <fieldset>
        <legend>Your visit</legend>
        <p>
          <label for="date">Date *</label>
          <input type="date" id="date" name="date" required data-error="Choose a date." aria-describedby="date-error">
          <span class="error" id="date-error"></span>
        </p>
        <p>
          <label for="time">Time *</label>
          <select id="time" name="time" required data-error="Choose a time." aria-describedby="time-error">
            <option value="">Choose a time</option>
            <option value="18:00">18:00</option>
            <option value="19:00">19:00</option>
            <option value="20:00">20:00</option>
            <option value="21:00">21:00</option>
          </select>
          <span class="error" id="time-error"></span>
        </p>
        <p>
          <label for="guests">Number of guests *</label>
          <input type="number" id="guests" name="guests" min="1" max="8" inputmode="numeric" required data-error="Enter a number of guests from 1 to 8." aria-describedby="guests-hint guests-error">
          <span class="hint" id="guests-hint">For more than 8, please phone us.</span>
          <span class="error" id="guests-error"></span>
        </p>
      </fieldset>

      <fieldset>
        <legend>Seating</legend>
        <label class="choice"><input type="radio" name="seating" value="any" checked> No preference</label>
        <label class="choice"><input type="radio" name="seating" value="inside"> Inside</label>
        <label class="choice"><input type="radio" name="seating" value="garden"> Garden</label>
      </fieldset>

      <fieldset>
        <legend>Anything we should prepare?</legend>
        <label class="choice"><input type="checkbox" name="needs" value="step-free"> Step-free access</label>
        <label class="choice"><input type="checkbox" name="needs" value="high-chair"> A high chair</label>
        <label class="choice"><input type="checkbox" name="needs" value="quiet"> A quiet table</label>
      </fieldset>

      <p>
        <label for="notes">Other notes</label>
        <textarea id="notes" name="notes" rows="3" maxlength="200"></textarea>
      </p>
      <button type="submit" class="btn">Book my table</button>
    </form>
  </main>
  <footer>
    <p>Old Mill Kitchen is a made-up restaurant used to teach page building.</p>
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
.skip { position: absolute; left: 0.5rem; top: -4rem; background-color: #ffffff; color: #1a1a1a; padding: 0.5rem 1rem; border: 2px solid #1a1a1a; z-index: 10; }
.skip:focus { top: 0.5rem; }
.top { padding: 0.75rem 1rem; background-color: #3a2e1a; }
.brand { margin: 0; color: #ffffff; font-weight: 800; font-size: 1.25rem; }
main { max-width: 38rem; margin: 0 auto; padding: 1rem; }

fieldset { border: 2px solid #c9bda9; border-radius: 8px; margin: 0 0 1rem; padding: 0.5rem 1rem 0.75rem; }
legend { font-weight: 700; padding: 0 0.5rem; }
label { display: block; font-weight: 600; margin-bottom: 0.25rem; }
.choice { font-weight: 400; display: flex; align-items: center; gap: 0.5rem; margin: 0.25rem 0; }
input[type="text"], input[type="email"], input[type="tel"], input[type="date"], input[type="number"], select, textarea { width: 100%; font: inherit; padding: 0.5rem 0.6rem; border: 2px solid #4a5560; border-radius: 6px; background-color: #ffffff; }
input[type="radio"], input[type="checkbox"] { width: 1.25rem; height: 1.25rem; }
.hint { display: block; font-size: 0.9rem; color: #4a5560; margin-top: 0.25rem; }
.error { display: block; font-weight: 700; color: #a4160e; margin-top: 0.25rem; }
.error:empty { display: none; }
input[aria-invalid="true"], select[aria-invalid="true"], textarea[aria-invalid="true"] { border-color: #a4160e; border-width: 3px; }

.summary { border: 3px solid #a4160e; border-radius: 8px; padding: 0.5rem 1rem; margin-bottom: 1rem; background-color: #fdf0ef; }
.summary[hidden] { display: none; }
.summary h2 { margin: 0.25rem 0; color: #a4160e; font-size: 1.15rem; }
.summary ul { margin: 0.25rem 0 0.5rem; padding-left: 1.25rem; }
.btn { font: inherit; font-weight: 600; padding: 0.6rem 1.25rem; background-color: #3a2e1a; color: #ffffff; border: 2px solid #3a2e1a; border-radius: 8px; cursor: pointer; }
footer { padding: 1.5rem 1rem; text-align: center; background-color: #f4efe6; }
footer p { margin: 0; }
```

## What every part does

| Code | What it does |
|---|---|
| `<form novalidate>` | Turns off the browser's own error bubbles. The rules (required, type, min, max) still apply, and the script reads their result. |
| `<fieldset> and <legend>` | A group with a name. A screen reader says "Seating, group" when you enter it, so "Inside" has context. |
| `<label for>` | Every field has a visible label tied to it. The asterisk is explained once, before the form. |
| `aria-describedby="email-hint email-error"` | Lists the ids of the hint and the error. A screen reader reads them after the label, so the person hears what is expected and what is wrong. |
| `data-error="..."` | Each field carries its own message, written as an instruction: "Enter an email address, such as name@example.com." |
| `field.checkValidity()` | True if the field passes all its rules. This reads the real rules, so the HTML stays the one place they are written. |
| `aria-invalid="true"` | Tells a screen reader that this field has a problem. The red border is only a second signal. |
| `"Error: " in the message` | The word makes the problem clear without colour. |
| `role="alert" with tabindex="-1"` | The summary is announced when it appears, and tabindex="-1" lets the script move focus to it without adding it to the Tab order. |
| `summary.focus()` | Moves the keyboard to the summary, so the person hears what is wrong before anything else. |
| `link in the summary` | Each link focuses its field. The person goes straight to the problem. |
| `input event clears the error` | When the person starts to fix a field, its message and aria-invalid go away. |
| `type="date", type="number", type="tel"` | Right keyboard on a phone and the right picker, with the same rules in the HTML. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 3 and 4 have solutions. Try them first.

## Next

You have finished the 41 projects. Go back to the [reference section](../../../reference/README.md) for a summary you can keep open while you build.
