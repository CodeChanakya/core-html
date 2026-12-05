# Solutions · Project 18 · Registration Form

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 1: A 4 to 12 character username

File: [`ex01.html`](ex01.html) and [`ex01.css`](ex01.css)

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
    <form action="../pages/echo.html" method="get">
      <div class="field">
        <label for="username">Username</label>
        <input type="text" id="username" name="username" autocomplete="username" required minlength="4" maxlength="12" pattern="[a-z0-9_]+" aria-describedby="username-hint">
        <small id="username-hint">4 to 12 characters: lowercase letters, digits and underscores.</small>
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

Styles:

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

## Exercise 2: A required website

File: [`ex02.html`](ex02.html) and [`ex02.css`](ex02.css)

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
    <form action="../pages/echo.html" method="get">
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
        <label for="site">Website</label>
        <input type="url" id="site" name="website" autocomplete="url" placeholder="https://example.com" required>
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

Styles:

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

## Exercise 4: A six-digit postal code

File: [`ex04.html`](ex04.html) and [`ex04.css`](ex04.css)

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
    <form action="../pages/echo.html" method="get">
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
        <label for="pin">Postal code</label>
        <input type="text" id="pin" name="pin" autocomplete="postal-code" inputmode="numeric" pattern="[0-9]{6}" aria-describedby="pin-hint">
        <small id="pin-hint">Exactly six digits.</small>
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

Styles:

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

