# 18 · Registration Form

**Phase 07 · Forms** &nbsp;|&nbsp; **Level:** Intermediate &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: Input types, Validation attributes, pattern, min, max, step, :user-invalid, autocomplete &nbsp;|&nbsp; Course material: Topics 38 and 39

---

## The problem

Browsers can check a lot before a form is sent, with no script: lengths, patterns, number ranges, dates, email and web addresses. This registration form uses each of those.

It also shows the one style rule that is easy to get wrong. Painting :invalid fields red marks every empty required field before anyone has typed. :user-invalid waits until the person has touched the field.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-18.svg"><img alt="Flow of Project 18, Registration Form, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-18.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A bouncer at the door with a clear list: the right length, the right shape, in the right range. Nobody gets through with a wrong value, and everyone is told why. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Constraint validation exposes validity states such as patternMismatch, rangeUnderflow and typeMismatch on every control. |

<details>
<summary>Text version of the flow</summary>

1. **Rules live in attributes** (Input): required, minlength, pattern, min and max describe what a good value looks like. (`validation attributes`)
2. **The browser checks on submit** (Check): The first invalid field is focused and a message is shown. No script is needed. (`checkValidity()`)
3. **The right type does extra work** (Work): date, number, tel and url each add their own keyboard, picker and shape check. (`type`)
4. **Error styling waits for the person** (Work): :user-invalid colours the field only after they have touched it. (`:user-invalid`)
5. **Valid input reaches the echo page** (Result): Only values that pass every rule are sent. (`pages/echo.html`)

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
  <title>Registration Form</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Registration Form</h1>
  </header>
  <main>
    <p>Every rule here is checked by the browser before the form is sent. There is no password field on purpose: this form sends by GET, which puts values in the address bar, and passwords must never travel that way.</p>
    <form action="pages/echo.html" method="get">
      <div class="field">
        <label for="username">Username</label>
        <input type="text" id="username" name="username" autocomplete="username" required minlength="3" maxlength="16" pattern="[a-z0-9_]+" aria-describedby="username-hint">
        <small id="username-hint">3 to 16 characters: lowercase letters, digits and underscores.</small>
      </div>
      <div class="field">
        <label for="fullname">Full name</label>
        <input type="text" id="fullname" name="fullname" autocomplete="name" required>
      </div>
      <div class="field">
        <label for="birth">Date of birth</label>
        <input type="date" id="birth" name="birth" autocomplete="bday" min="1900-01-01" max="2012-12-31" required>
      </div>
      <div class="field">
        <label for="age">Years of experience</label>
        <input type="number" id="age" name="years" min="0" max="60" step="1" inputmode="numeric">
      </div>
      <div class="field">
        <label for="phone">Phone (optional)</label>
        <input type="tel" id="phone" name="phone" autocomplete="tel" pattern="[0-9 +]{7,20}">
      </div>
      <div class="field">
        <label for="site">Website (optional)</label>
        <input type="url" id="site" name="website" autocomplete="url" placeholder="https://example.com">
      </div>
      <div class="field">
        <label><input type="checkbox" name="terms" value="accepted" required> I accept the terms</label>
      </div>
      <button type="submit" class="btn">Register</button>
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
label:has(input[type="checkbox"]) { display: flex; gap: 0.5rem; align-items: center; font-weight: 400; }
input[type="text"], input[type="date"], input[type="number"], input[type="tel"], input[type="url"] {
  width: 100%;
  font: inherit;
  padding: 0.55rem 0.7rem;
  border: 2px solid #5f6b76;
  border-radius: 6px;
  background-color: #ffffff;
  color: #1a1a1a;
}
small { color: #4a5560; }

/* :user-invalid matches only after the person has interacted with the field.
   Plain :invalid would paint every empty required field red before anyone typed. */
input:user-invalid { border-color: #b3261e; background-color: #fdecea; }
input:user-valid:not([type="checkbox"]) { border-color: #1b6e3c; }

input:focus-visible, .btn:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
.btn {
  font: inherit; font-weight: 600; padding: 0.65rem 1.25rem;
  background-color: #0b5cad; color: #ffffff; border: 0; border-radius: 8px; cursor: pointer;
}
```

## What every part does

| Code | What it does |
|---|---|
| `required` | The field must be filled. For a checkbox it must be ticked. |
| `minlength="3" maxlength="16"` | Length limits. maxlength stops typing at the limit, and minlength is checked when sending. |
| `pattern="[a-z0-9_]+"` | A regular expression the whole value must match. Always say what it allows in visible text, because the default message is vague. |
| `type="date" min max` | A date picker. min and max bound it. Dates go in the form year-month-day, whatever the picker shows. |
| `type="number" min max step` | Numbers only, within a range, in steps. inputmode="numeric" asks phones for the number pad. |
| `type="tel"` | A phone number. The browser does not check its shape, so add a pattern. This one allows digits, spaces and a plus sign, 7 to 20 characters. Browsers compile patterns in strict mode, so a bracket or a dash in a character class has to be escaped; a pattern that does not compile is ignored and logs an error. |
| `type="url"` | Must start with a scheme such as https. The placeholder shows an example, and it is not a label. |
| `autocomplete="username" / "bday" / "tel"` | Standard tokens that let the browser fill in the field. |
| `:user-invalid` | Matches an invalid field after the person has changed it and left it. Use it for error styling instead of :invalid. |
| `No password field` | GET forms put values in the address, the history and server logs. A password belongs in a POST over HTTPS, handled by a server. This course does not collect any real data. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 1, 2 and 4 have solutions. Try them first.

## Next

Next: [19 Survey Design](../19-survey-design/README.md) groups controls into fieldsets for choices and ratings.
