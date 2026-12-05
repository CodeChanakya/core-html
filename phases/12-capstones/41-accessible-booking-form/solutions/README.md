# Solutions · Project 41 · Accessible Booking Form

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 3: A darker error red

File: [`ex03.html`](ex03.html) and [`ex03.css`](ex03.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Book a table | Old Mill Kitchen</title>
  <link rel="stylesheet" href="style.css">
  <script src="../booking.js" defer></script>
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

    <form id="booking" action="../pages/echo.html" method="get" novalidate>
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

Styles:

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
.error { display: block; font-weight: 700; color: #8f1008; margin-top: 0.25rem; }
.error:empty { display: none; }
input[aria-invalid="true"], select[aria-invalid="true"], textarea[aria-invalid="true"] { border-color: #8f1008; border-width: 3px; }

.summary { border: 3px solid #8f1008; border-radius: 8px; padding: 0.5rem 1rem; margin-bottom: 1rem; background-color: #fdf0ef; }
.summary[hidden] { display: none; }
.summary h2 { margin: 0.25rem 0; color: #8f1008; font-size: 1.15rem; }
.summary ul { margin: 0.25rem 0 0.5rem; padding-left: 1.25rem; }
.btn { font: inherit; font-weight: 600; padding: 0.6rem 1.25rem; background-color: #3a2e1a; color: #ffffff; border: 2px solid #3a2e1a; border-radius: 8px; cursor: pointer; }
footer { padding: 1.5rem 1rem; text-align: center; background-color: #f4efe6; }
footer p { margin: 0; }
```

## Exercise 4: Up to ten guests

File: [`ex04.html`](ex04.html) and [`ex04.css`](ex04.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Book a table | Old Mill Kitchen</title>
  <link rel="stylesheet" href="style.css">
  <script src="../booking.js" defer></script>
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

    <form id="booking" action="../pages/echo.html" method="get" novalidate>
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
          <input type="number" id="guests" name="guests" min="1" max="10" inputmode="numeric" required data-error="Enter a number of guests from 1 to 10." aria-describedby="guests-hint guests-error">
          <span class="hint" id="guests-hint">For more than 10, please phone us.</span>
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

Styles:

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

