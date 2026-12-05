# Solutions · Project 24 · Fix the Inaccessible Page

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 4: A table for the hours

File: [`ex04.html`](ex04.html) and [`ex04.css`](ex04.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Greenfield Library: opening hours and new books</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <a class="skip" href="#main">Skip to main content</a>
  <header>
    <h1>Greenfield Library</h1>
    <nav aria-label="Main">
      <ul>
        <li><a href="#hours">Opening hours</a></li>
        <li><a href="#new">New this month</a></li>
        <li><a href="#join">Newsletter</a></li>
      </ul>
    </nav>
  </header>

  <main id="main">
    <section id="hours" aria-labelledby="h-hours">
      <h2 id="h-hours">Opening hours</h2>
      <table>
        <caption>Opening hours by day</caption>
        <thead>
          <tr><th scope="col">Day</th><th scope="col">Open</th></tr>
        </thead>
        <tbody>
          <tr><th scope="row">Monday to Friday</th><td>9:00 to 18:00</td></tr>
          <tr><th scope="row">Saturday</th><td>10:00 to 16:00</td></tr>
          <tr><th scope="row">Sunday</th><td>Closed</td></tr>
        </tbody>
      </table>
    </section>

    <section id="new" aria-labelledby="h-new">
      <h2 id="h-new">New this month</h2>
      <figure>
        <img src="../images/books.svg" alt="A stack of three hardback books: green at the bottom, then yellow, then blue" width="240" height="160">
        <figcaption>Three new arrivals on the front desk.</figcaption>
      </figure>
      <p>Read the <a href="#join">full list of new titles in the newsletter</a>.</p>
      <img class="divider" src="../images/divider.svg" alt="" width="240" height="12">
    </section>

    <section id="join" aria-labelledby="h-join">
      <h2 id="h-join">Join the newsletter</h2>
      <form action="../pages/echo.html" method="get">
        <p>
          <label for="email">Email address</label>
          <input type="email" id="email" name="email" autocomplete="email" required aria-describedby="email-hint">
        </p>
        <p id="email-hint" class="hint">We send one email a month.</p>
        <button type="submit" class="btn">Sign up</button>
      </form>
    </section>
  </main>

  <footer>
    <p>Greenfield Library. A page for the Core HTML course.</p>
  </footer>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }

/* A skip link is the first thing a keyboard user reaches. It stays off screen until it has focus. */
.skip { position: absolute; left: 0.5rem; top: -4rem; padding: 0.5rem 1rem; background-color: #ffffff; color: #1a1a1a; border: 2px solid #1a1a1a; border-radius: 8px; z-index: 10; }
.skip:focus { top: 0.5rem; }

header { padding: 1rem; background-color: #1b5e20; color: #ffffff; }
header h1 { margin: 0 0 0.5rem; }
nav ul { display: flex; gap: 1rem; flex-wrap: wrap; list-style: none; margin: 0; padding: 0; }
nav a { color: #ffffff; }

main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
footer { max-width: 40rem; margin: 0 auto; padding: 1rem; color: #4a5560; }
h2 { color: #1b5e20; }
a { color: #0b4f9c; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

.hint { color: #4a5560; font-size: 0.9rem; margin-top: 0; }
input { font: inherit; padding: 0.4rem 0.6rem; border: 2px solid #4a5560; border-radius: 6px; }
label { display: block; font-weight: 600; margin-bottom: 0.25rem; }
.btn { font: inherit; font-weight: 600; padding: 0.55rem 1.1rem; background-color: #1b5e20; color: #ffffff; border: 0; border-radius: 8px; cursor: pointer; }
table { border-collapse: collapse; width: 100%; }
caption { text-align: left; font-weight: 600; padding-bottom: 0.25rem; }
th, td { border: 1px solid #c4ccd4; padding: 0.4rem 0.6rem; text-align: left; }
```

## Exercise 5: A name field

File: [`ex05.html`](ex05.html) and [`ex05.css`](ex05.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Greenfield Library: opening hours and new books</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <a class="skip" href="#main">Skip to main content</a>
  <header>
    <h1>Greenfield Library</h1>
    <nav aria-label="Main">
      <ul>
        <li><a href="#hours">Opening hours</a></li>
        <li><a href="#new">New this month</a></li>
        <li><a href="#join">Newsletter</a></li>
      </ul>
    </nav>
  </header>

  <main id="main">
    <section id="hours" aria-labelledby="h-hours">
      <h2 id="h-hours">Opening hours</h2>
      <ul>
        <li>Monday to Friday: 9:00 to 18:00</li>
        <li>Saturday: 10:00 to 16:00</li>
        <li>Sunday: closed</li>
      </ul>
    </section>

    <section id="new" aria-labelledby="h-new">
      <h2 id="h-new">New this month</h2>
      <figure>
        <img src="../images/books.svg" alt="A stack of three hardback books: green at the bottom, then yellow, then blue" width="240" height="160">
        <figcaption>Three new arrivals on the front desk.</figcaption>
      </figure>
      <p>Read the <a href="#join">full list of new titles in the newsletter</a>.</p>
      <img class="divider" src="../images/divider.svg" alt="" width="240" height="12">
    </section>

    <section id="join" aria-labelledby="h-join">
      <h2 id="h-join">Join the newsletter</h2>
      <form action="../pages/echo.html" method="get">
        <p>
          <label for="name">Your name</label>
          <input type="text" id="name" name="name" autocomplete="name" required aria-describedby="name-hint">
        </p>
        <p id="name-hint" class="hint">We use it to greet you in the email.</p>
        <p>
          <label for="email">Email address</label>
          <input type="email" id="email" name="email" autocomplete="email" required aria-describedby="email-hint">
        </p>
        <p id="email-hint" class="hint">We send one email a month.</p>
        <button type="submit" class="btn">Sign up</button>
      </form>
    </section>
  </main>

  <footer>
    <p>Greenfield Library. A page for the Core HTML course.</p>
  </footer>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }

/* A skip link is the first thing a keyboard user reaches. It stays off screen until it has focus. */
.skip { position: absolute; left: 0.5rem; top: -4rem; padding: 0.5rem 1rem; background-color: #ffffff; color: #1a1a1a; border: 2px solid #1a1a1a; border-radius: 8px; z-index: 10; }
.skip:focus { top: 0.5rem; }

header { padding: 1rem; background-color: #1b5e20; color: #ffffff; }
header h1 { margin: 0 0 0.5rem; }
nav ul { display: flex; gap: 1rem; flex-wrap: wrap; list-style: none; margin: 0; padding: 0; }
nav a { color: #ffffff; }

main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
footer { max-width: 40rem; margin: 0 auto; padding: 1rem; color: #4a5560; }
h2 { color: #1b5e20; }
a { color: #0b4f9c; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

.hint { color: #4a5560; font-size: 0.9rem; margin-top: 0; }
input { font: inherit; padding: 0.4rem 0.6rem; border: 2px solid #4a5560; border-radius: 6px; }
label { display: block; font-weight: 600; margin-bottom: 0.25rem; }
.btn { font: inherit; font-weight: 600; padding: 0.55rem 1.1rem; background-color: #1b5e20; color: #ffffff; border: 0; border-radius: 8px; cursor: pointer; }
table { border-collapse: collapse; width: 100%; }
caption { text-align: left; font-weight: 600; padding-bottom: 0.25rem; }
th, td { border: 1px solid #c4ccd4; padding: 0.4rem 0.6rem; text-align: left; }
```

## Exercise 6: A French greeting

File: [`ex06.html`](ex06.html) and [`ex06.css`](ex06.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Greenfield Library: opening hours and new books</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <a class="skip" href="#main">Skip to main content</a>
  <header>
    <h1>Greenfield Library</h1>
    <nav aria-label="Main">
      <ul>
        <li><a href="#hours">Opening hours</a></li>
        <li><a href="#new">New this month</a></li>
        <li><a href="#join">Newsletter</a></li>
      </ul>
    </nav>
  </header>

  <main id="main">
    <section id="hours" aria-labelledby="h-hours">
      <h2 id="h-hours">Opening hours</h2>
      <ul>
        <li>Monday to Friday: 9:00 to 18:00</li>
        <li>Saturday: 10:00 to 16:00</li>
        <li>Sunday: closed</li>
      </ul>
    </section>

    <section id="new" aria-labelledby="h-new">
      <h2 id="h-new">New this month</h2>
      <figure>
        <img src="../images/books.svg" alt="A stack of three hardback books: green at the bottom, then yellow, then blue" width="240" height="160">
        <figcaption>Three new arrivals on the front desk.</figcaption>
      </figure>
      <p lang="fr">Bienvenue à la bibliothèque de Greenfield.</p>
      <p>Read the <a href="#join">full list of new titles in the newsletter</a>.</p>
      <img class="divider" src="../images/divider.svg" alt="" width="240" height="12">
    </section>

    <section id="join" aria-labelledby="h-join">
      <h2 id="h-join">Join the newsletter</h2>
      <form action="../pages/echo.html" method="get">
        <p>
          <label for="email">Email address</label>
          <input type="email" id="email" name="email" autocomplete="email" required aria-describedby="email-hint">
        </p>
        <p id="email-hint" class="hint">We send one email a month.</p>
        <button type="submit" class="btn">Sign up</button>
      </form>
    </section>
  </main>

  <footer>
    <p>Greenfield Library. A page for the Core HTML course.</p>
  </footer>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }

/* A skip link is the first thing a keyboard user reaches. It stays off screen until it has focus. */
.skip { position: absolute; left: 0.5rem; top: -4rem; padding: 0.5rem 1rem; background-color: #ffffff; color: #1a1a1a; border: 2px solid #1a1a1a; border-radius: 8px; z-index: 10; }
.skip:focus { top: 0.5rem; }

header { padding: 1rem; background-color: #1b5e20; color: #ffffff; }
header h1 { margin: 0 0 0.5rem; }
nav ul { display: flex; gap: 1rem; flex-wrap: wrap; list-style: none; margin: 0; padding: 0; }
nav a { color: #ffffff; }

main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
footer { max-width: 40rem; margin: 0 auto; padding: 1rem; color: #4a5560; }
h2 { color: #1b5e20; }
a { color: #0b4f9c; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

.hint { color: #4a5560; font-size: 0.9rem; margin-top: 0; }
input { font: inherit; padding: 0.4rem 0.6rem; border: 2px solid #4a5560; border-radius: 6px; }
label { display: block; font-weight: 600; margin-bottom: 0.25rem; }
.btn { font: inherit; font-weight: 600; padding: 0.55rem 1.1rem; background-color: #1b5e20; color: #ffffff; border: 0; border-radius: 8px; cursor: pointer; }
table { border-collapse: collapse; width: 100%; }
caption { text-align: left; font-weight: 600; padding-bottom: 0.25rem; }
th, td { border: 1px solid #c4ccd4; padding: 0.4rem 0.6rem; text-align: left; }
```

