# 17 · Contact Form

**Phase 07 · Forms** &nbsp;|&nbsp; **Level:** Beginner &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: form, action, method, label and for, Input types, select and textarea, required &nbsp;|&nbsp; Course material: Topics 36 and 37

---

## The problem

A form is where a page stops talking and starts listening, and most of the ways a form fails are quiet. A missing label makes a field unusable with a screen reader and awkward to tap. A wrong input type means no email keyboard on a phone. A button with no type may submit when it should not.

This contact form has the five kinds of control most forms need: text, email, a menu, a text area and a checkbox. Every one has a visible label tied to it, and the page ends at an echo page, so you can see the names and values that would be sent, without anything being sent or stored.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-17.svg"><img alt="Flow of Project 17, Contact Form, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-17.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A paper form with labelled boxes: each box has a printed name next to it, and the clerk who reads it needs both the name and what you wrote. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Browser validation is advice, not enforcement. The server must validate again, and it must treat every value as untrusted text. |

<details>
<summary>Text version of the flow</summary>

1. **Every control gets a label** (Input): for and id join them, so a click on the words reaches the box and a screen reader reads both. (`label for`)
2. **Pick the right input type** (Work): email, tel, select and textarea each bring a better keyboard and built-in checks. (`type`)
3. **The browser checks before sending** (Check): required fields and email shape are checked, and the first problem is shown. (`required`)
4. **Names become the keys** (Work): Only controls with a name are sent, and the name is the key beside the value. (`name`)
5. **An echo page shows the result** (Result): Nothing is stored. The page lists each name and value that arrived. (`pages/echo.html`)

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
  <title>Contact Form</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Contact Form</h1>
  </header>
  <main>
    <p>Fields marked required must be filled in. Nothing is stored: after you send, an echo page shows what the form would have sent.</p>
    <form action="pages/echo.html" method="get">
      <div class="field">
        <label for="name">Your name</label>
        <input type="text" id="name" name="name" autocomplete="name" required>
      </div>
      <div class="field">
        <label for="email">Email address</label>
        <input type="email" id="email" name="email" autocomplete="email" required aria-describedby="email-hint">
        <small id="email-hint">We only use it to reply to you.</small>
      </div>
      <div class="field">
        <label for="topic">Topic</label>
        <select id="topic" name="topic">
          <option value="question">A question</option>
          <option value="bug">A problem with the site</option>
          <option value="other">Something else</option>
        </select>
      </div>
      <div class="field">
        <label for="message">Message</label>
        <textarea id="message" name="message" rows="5" required></textarea>
      </div>
      <div class="field">
        <label><input type="checkbox" name="copy" value="yes"> Send me a copy</label>
      </div>
      <button type="submit" class="btn">Send message</button>
    </form>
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
main { max-width: 36rem; margin: 0 auto; padding: 1rem; }

.field { margin-bottom: 1rem; }
label { display: block; font-weight: 600; margin-bottom: 0.25rem; }
/* A label wrapped around a checkbox reads better in a row. */
label:has(input[type="checkbox"]) { display: flex; gap: 0.5rem; align-items: center; font-weight: 400; }
input[type="text"], input[type="email"], select, textarea {
  width: 100%;
  font: inherit;
  padding: 0.55rem 0.7rem;
  border: 2px solid #5f6b76;
  border-radius: 6px;
  background-color: #ffffff;
  color: #1a1a1a;
}
small { color: #4a5560; }
input:focus-visible, select:focus-visible, textarea:focus-visible, .btn:focus-visible {
  outline: 3px solid #f5a300;
  outline-offset: 2px;
}
.btn {
  font: inherit; font-weight: 600; padding: 0.65rem 1.25rem;
  background-color: #0b5cad; color: #ffffff; border: 0; border-radius: 8px; cursor: pointer;
}
```

## What every part does

| Code | What it does |
|---|---|
| `<form action="pages/echo.html" method="get">` | action is where the data goes, method is how. GET puts the fields in the address, which suits a search. Anything private, like a password, must go by POST over HTTPS. Here the action is a local echo page so nothing leaves your computer. |
| `<label for="name">` | The visible name of a field. for matches the id of the input, which links them: clicking the label focuses the field, and a screen reader announces the label with it. |
| `<input type="text" id="name" name="name">` | id links the label, and name is the key sent with the value. Without a name the field is not sent at all. |
| `type="email"` | Phones show the email keyboard, and the browser checks the shape of the address before sending. |
| `autocomplete="name" / "email"` | Lets the browser fill in what it already knows. It helps everyone and is required to pass a WCAG success criterion. |
| `required` | The browser refuses to submit while the field is empty and shows a message. It is a convenience, not security, because anyone can bypass it. The server must check again. |
| `aria-describedby="email-hint"` | Connects the hint text to the field, so it is read out with the field. |
| `<select> / <option value>` | A menu. The value of the chosen option is what is sent, and the text is what the person sees. |
| `<textarea rows="5">` | Multi-line text. It has an opening and closing tag, and its content is the starting value. |
| `<label><input type="checkbox"> ...</label>` | Wrapping the input inside the label also links them, with no for needed. The whole line becomes the click target. |
| `<button type="submit">` | Sends the form. It is the default type inside a form, written out so it is clear. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 1, 3 and 4 have solutions. Try them first.

## Next

Next: [18 Registration Form](../18-registration-form/README.md) adds validation rules and more input types.
