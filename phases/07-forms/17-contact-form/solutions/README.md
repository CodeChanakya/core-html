# Solutions · Project 17 · Contact Form

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 1: A phone number

File: [`ex01.html`](ex01.html) and [`ex01.css`](ex01.css)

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
    <form action="../pages/echo.html" method="get">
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
        <label for="phone">Phone number (optional)</label>
        <input type="tel" id="phone" name="phone" autocomplete="tel">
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

Styles:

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

## Exercise 3: A blank first option

File: [`ex03.html`](ex03.html) and [`ex03.css`](ex03.css)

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
    <form action="../pages/echo.html" method="get">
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
        <select id="topic" name="topic" required>
          <option value="">Choose a topic</option>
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

Styles:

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

## Exercise 4: A message limit

File: [`ex04.html`](ex04.html) and [`ex04.css`](ex04.css)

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
    <form action="../pages/echo.html" method="get">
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
        <textarea id="message" name="message" rows="5" maxlength="500" required aria-describedby="msg-hint"></textarea>
        <small id="msg-hint">Up to 500 characters.</small>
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

Styles:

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

