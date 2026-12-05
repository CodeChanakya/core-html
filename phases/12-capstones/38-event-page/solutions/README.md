# Solutions · Project 38 · Event Page

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 3: A darker table header

File: [`ex03.html`](ex03.html) and [`ex03.css`](ex03.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Pages That Last | Meetup on 14 March 2027</title>
  <meta name="description" content="A free one-day meetup about building web pages that last, on 14 March 2027 in Pune.">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="top">
    <p class="brand">Pages That Last</p>
    <nav aria-label="Main">
      <ul>
        <li><a href="#schedule">Schedule</a></li>
        <li><a href="#venue">Venue</a></li>
        <li><a href="#faq">Questions</a></li>
        <li><a href="#register">Register</a></li>
      </ul>
    </nav>
  </header>
  <main id="main">
    <section class="hero" aria-labelledby="h-hero">
      <p class="kicker">A one-day meetup</p>
      <h1 id="h-hero">Pages That Last</h1>
      <p class="when"><time datetime="2027-03-14">Sunday 14 March 2027</time>, <time datetime="09:30">9:30</time> to <time datetime="16:00">16:00</time></p>
      <a class="btn" href="#register">Reserve a seat</a>
    </section>

    <section aria-labelledby="h-facts">
      <h2 id="h-facts">At a glance</h2>
      <dl class="facts">
        <div><dt>Where</dt><dd>Old Mill Hall, Pune</dd></div>
        <div><dt>Price</dt><dd>Free</dd></div>
        <div><dt>Seats</dt><dd>120</dd></div>
        <div><dt>Language</dt><dd>English</dd></div>
      </dl>
    </section>

    <section id="schedule" aria-labelledby="h-sched">
      <h2 id="h-sched">Schedule</h2>
      <div class="scroll" tabindex="0">
        <table>
          <caption>Talks and breaks on the day</caption>
          <thead>
            <tr><th scope="col">Time</th><th scope="col">Session</th><th scope="col">Room</th></tr>
          </thead>
          <tbody>
          <tr><th scope="row"><time datetime="09:30">09:30</time></th><td>Doors open</td><td>Foyer</td></tr>
          <tr><th scope="row"><time datetime="10:00">10:00</time></th><td>Welcome and first talk</td><td>Hall A</td></tr>
          <tr><th scope="row"><time datetime="11:30">11:30</time></th><td>Workshop: accessible forms</td><td>Room 2</td></tr>
          <tr><th scope="row"><time datetime="13:00">13:00</time></th><td>Lunch</td><td>Foyer</td></tr>
          <tr><th scope="row"><time datetime="14:00">14:00</time></th><td>Panel: pages that last</td><td>Hall A</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section id="venue" aria-labelledby="h-venue">
      <h2 id="h-venue">Venue</h2>
      <address>Old Mill Hall<br>12 River Road<br>Pune 411001</address>
      <p>Step-free entrance on the east side. Quiet room on the first floor. The nearest bus stop is Mill Gate, two minutes on foot.</p>
    </section>

    <section id="faq" aria-labelledby="h-faq">
      <h2 id="h-faq">Questions</h2>
      <details>
        <summary>Do I need to bring anything?</summary>
        <p>Only a laptop if you want to join the workshop. Power sockets are at every table.</p>
      </details>
      <details>
        <summary>Will the talks be recorded?</summary>
        <p>Yes. Videos with captions will be posted within a week.</p>
      </details>
      <details>
        <summary>Is food provided?</summary>
        <p>Lunch is included. Tell us about dietary needs when you register.</p>
      </details>
    </section>

    <section id="register" aria-labelledby="h-reg">
      <h2 id="h-reg">Register</h2>
      <form action="../pages/echo.html" method="get">
        <p>
          <label for="name">Your name</label>
          <input type="text" id="name" name="name" autocomplete="name" required>
        </p>
        <p>
          <label for="email">Email address</label>
          <input type="email" id="email" name="email" autocomplete="email" required>
        </p>
        <fieldset>
          <legend>Ticket</legend>
          <label class="choice"><input type="radio" name="ticket" value="standard" checked> Standard</label>
          <label class="choice"><input type="radio" name="ticket" value="student"> Student</label>
        </fieldset>
        <p>
          <label for="track">Afternoon track</label>
          <select id="track" name="track">
            <option value="panel">Panel: pages that last</option>
            <option value="workshop">Workshop: accessible forms</option>
          </select>
        </p>
        <p>
          <label class="choice"><input type="checkbox" name="updates" value="yes"> Send me news of the next meetup</label>
        </p>
        <button type="submit" class="btn">Reserve my seat</button>
      </form>
    </section>
  </main>
  <footer>
    <p>Pages That Last is run by volunteers. Questions? Write to the address on the registration page.</p>
  </footer>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.6; }
a { color: #8a2b0b; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
.skip { position: absolute; left: 0.5rem; top: -4rem; background-color: #ffffff; color: #1a1a1a; padding: 0.5rem 1rem; border: 2px solid #1a1a1a; z-index: 10; }
.skip:focus { top: 0.5rem; }

.top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem 1rem; padding: 0.75rem 1rem; background-color: #3b1a0a; }
.brand { margin: 0; color: #ffffff; font-weight: 700; font-size: 1.25rem; }
.top ul { display: flex; flex-wrap: wrap; gap: 1rem; list-style: none; margin: 0; padding: 0; }
.top a { color: #ffffff; }

main { max-width: 52rem; margin: 0 auto; padding: 0 1rem; }
section { padding: 1.5rem 0; scroll-margin-top: 4rem; }
h1 { font-size: clamp(2rem, 7vw, 3.5rem); line-height: 1.1; margin: 0 0 0.5rem; }
h2 { color: #3b1a0a; margin-top: 0; }
.hero { padding: 3rem 0 2rem; }
.kicker { margin: 0; text-transform: uppercase; letter-spacing: 0.08em; font-weight: 700; color: #8a2b0b; }
.when { font-size: 1.25rem; }
.btn { display: inline-block; font: inherit; font-weight: 600; padding: 0.6rem 1.25rem; background-color: #8a2b0b; color: #ffffff; border: 2px solid #8a2b0b; border-radius: 8px; text-decoration: none; cursor: pointer; }

.facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr)); gap: 0.75rem; margin: 0; }
.facts div { background-color: #fbf0e8; border-radius: 8px; padding: 0.5rem 0.75rem; }
.facts dt { font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em; }
.facts dd { margin: 0; font-size: 1.25rem; font-weight: 700; }

.scroll { overflow-x: auto; }
table { border-collapse: collapse; width: 100%; min-width: 30rem; }
caption { text-align: left; font-weight: 600; padding-bottom: 0.5rem; }
th, td { text-align: left; padding: 0.5rem 0.75rem; border-bottom: 1px solid #d9c9bd; }
thead th { background-color: #1f3d2b; color: #ffffff; }
address { font-style: normal; font-weight: 600; margin-bottom: 0.75rem; }

details { border: 1px solid #d9c9bd; border-radius: 8px; padding: 0.5rem 0.75rem; margin-bottom: 0.5rem; }
summary { cursor: pointer; font-weight: 600; }

form { max-width: 32rem; }
label { display: block; font-weight: 600; margin-bottom: 0.25rem; }
.choice { font-weight: 400; display: flex; align-items: center; gap: 0.5rem; }
input[type="text"], input[type="email"], select { width: 100%; font: inherit; padding: 0.5rem 0.6rem; border: 2px solid #4a5560; border-radius: 6px; }
input[type="radio"], input[type="checkbox"] { width: 1.25rem; height: 1.25rem; }
fieldset { border: 2px solid #d9c9bd; border-radius: 8px; margin: 0 0 1rem; }
footer { padding: 1.5rem 1rem; text-align: center; background-color: #fbf0e8; }
footer p { margin: 0; }
```

## Exercise 4: A closing session

File: [`ex04.html`](ex04.html) and [`ex04.css`](ex04.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Pages That Last | Meetup on 14 March 2027</title>
  <meta name="description" content="A free one-day meetup about building web pages that last, on 14 March 2027 in Pune.">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="top">
    <p class="brand">Pages That Last</p>
    <nav aria-label="Main">
      <ul>
        <li><a href="#schedule">Schedule</a></li>
        <li><a href="#venue">Venue</a></li>
        <li><a href="#faq">Questions</a></li>
        <li><a href="#register">Register</a></li>
      </ul>
    </nav>
  </header>
  <main id="main">
    <section class="hero" aria-labelledby="h-hero">
      <p class="kicker">A one-day meetup</p>
      <h1 id="h-hero">Pages That Last</h1>
      <p class="when"><time datetime="2027-03-14">Sunday 14 March 2027</time>, <time datetime="09:30">9:30</time> to <time datetime="16:00">16:00</time></p>
      <a class="btn" href="#register">Reserve a seat</a>
    </section>

    <section aria-labelledby="h-facts">
      <h2 id="h-facts">At a glance</h2>
      <dl class="facts">
        <div><dt>Where</dt><dd>Old Mill Hall, Pune</dd></div>
        <div><dt>Price</dt><dd>Free</dd></div>
        <div><dt>Seats</dt><dd>120</dd></div>
        <div><dt>Language</dt><dd>English</dd></div>
      </dl>
    </section>

    <section id="schedule" aria-labelledby="h-sched">
      <h2 id="h-sched">Schedule</h2>
      <div class="scroll" tabindex="0">
        <table>
          <caption>Talks and breaks on the day</caption>
          <thead>
            <tr><th scope="col">Time</th><th scope="col">Session</th><th scope="col">Room</th></tr>
          </thead>
          <tbody>
          <tr><th scope="row"><time datetime="09:30">09:30</time></th><td>Doors open</td><td>Foyer</td></tr>
          <tr><th scope="row"><time datetime="10:00">10:00</time></th><td>Welcome and first talk</td><td>Hall A</td></tr>
          <tr><th scope="row"><time datetime="11:30">11:30</time></th><td>Workshop: accessible forms</td><td>Room 2</td></tr>
          <tr><th scope="row"><time datetime="13:00">13:00</time></th><td>Lunch</td><td>Foyer</td></tr>
          <tr><th scope="row"><time datetime="14:00">14:00</time></th><td>Panel: pages that last</td><td>Hall A</td></tr>
          <tr><th scope="row"><time datetime="15:30">15:30</time></th><td>Closing and thanks</td><td>Hall A</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section id="venue" aria-labelledby="h-venue">
      <h2 id="h-venue">Venue</h2>
      <address>Old Mill Hall<br>12 River Road<br>Pune 411001</address>
      <p>Step-free entrance on the east side. Quiet room on the first floor. The nearest bus stop is Mill Gate, two minutes on foot.</p>
    </section>

    <section id="faq" aria-labelledby="h-faq">
      <h2 id="h-faq">Questions</h2>
      <details>
        <summary>Do I need to bring anything?</summary>
        <p>Only a laptop if you want to join the workshop. Power sockets are at every table.</p>
      </details>
      <details>
        <summary>Will the talks be recorded?</summary>
        <p>Yes. Videos with captions will be posted within a week.</p>
      </details>
      <details>
        <summary>Is food provided?</summary>
        <p>Lunch is included. Tell us about dietary needs when you register.</p>
      </details>
    </section>

    <section id="register" aria-labelledby="h-reg">
      <h2 id="h-reg">Register</h2>
      <form action="../pages/echo.html" method="get">
        <p>
          <label for="name">Your name</label>
          <input type="text" id="name" name="name" autocomplete="name" required>
        </p>
        <p>
          <label for="email">Email address</label>
          <input type="email" id="email" name="email" autocomplete="email" required>
        </p>
        <fieldset>
          <legend>Ticket</legend>
          <label class="choice"><input type="radio" name="ticket" value="standard" checked> Standard</label>
          <label class="choice"><input type="radio" name="ticket" value="student"> Student</label>
        </fieldset>
        <p>
          <label for="track">Afternoon track</label>
          <select id="track" name="track">
            <option value="panel">Panel: pages that last</option>
            <option value="workshop">Workshop: accessible forms</option>
          </select>
        </p>
        <p>
          <label class="choice"><input type="checkbox" name="updates" value="yes"> Send me news of the next meetup</label>
        </p>
        <button type="submit" class="btn">Reserve my seat</button>
      </form>
    </section>
  </main>
  <footer>
    <p>Pages That Last is run by volunteers. Questions? Write to the address on the registration page.</p>
  </footer>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.6; }
a { color: #8a2b0b; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
.skip { position: absolute; left: 0.5rem; top: -4rem; background-color: #ffffff; color: #1a1a1a; padding: 0.5rem 1rem; border: 2px solid #1a1a1a; z-index: 10; }
.skip:focus { top: 0.5rem; }

.top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem 1rem; padding: 0.75rem 1rem; background-color: #3b1a0a; }
.brand { margin: 0; color: #ffffff; font-weight: 700; font-size: 1.25rem; }
.top ul { display: flex; flex-wrap: wrap; gap: 1rem; list-style: none; margin: 0; padding: 0; }
.top a { color: #ffffff; }

main { max-width: 52rem; margin: 0 auto; padding: 0 1rem; }
section { padding: 1.5rem 0; scroll-margin-top: 4rem; }
h1 { font-size: clamp(2rem, 7vw, 3.5rem); line-height: 1.1; margin: 0 0 0.5rem; }
h2 { color: #3b1a0a; margin-top: 0; }
.hero { padding: 3rem 0 2rem; }
.kicker { margin: 0; text-transform: uppercase; letter-spacing: 0.08em; font-weight: 700; color: #8a2b0b; }
.when { font-size: 1.25rem; }
.btn { display: inline-block; font: inherit; font-weight: 600; padding: 0.6rem 1.25rem; background-color: #8a2b0b; color: #ffffff; border: 2px solid #8a2b0b; border-radius: 8px; text-decoration: none; cursor: pointer; }

.facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr)); gap: 0.75rem; margin: 0; }
.facts div { background-color: #fbf0e8; border-radius: 8px; padding: 0.5rem 0.75rem; }
.facts dt { font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em; }
.facts dd { margin: 0; font-size: 1.25rem; font-weight: 700; }

.scroll { overflow-x: auto; }
table { border-collapse: collapse; width: 100%; min-width: 30rem; }
caption { text-align: left; font-weight: 600; padding-bottom: 0.5rem; }
th, td { text-align: left; padding: 0.5rem 0.75rem; border-bottom: 1px solid #d9c9bd; }
thead th { background-color: #3b1a0a; color: #ffffff; }
address { font-style: normal; font-weight: 600; margin-bottom: 0.75rem; }

details { border: 1px solid #d9c9bd; border-radius: 8px; padding: 0.5rem 0.75rem; margin-bottom: 0.5rem; }
summary { cursor: pointer; font-weight: 600; }

form { max-width: 32rem; }
label { display: block; font-weight: 600; margin-bottom: 0.25rem; }
.choice { font-weight: 400; display: flex; align-items: center; gap: 0.5rem; }
input[type="text"], input[type="email"], select { width: 100%; font: inherit; padding: 0.5rem 0.6rem; border: 2px solid #4a5560; border-radius: 6px; }
input[type="radio"], input[type="checkbox"] { width: 1.25rem; height: 1.25rem; }
fieldset { border: 2px solid #d9c9bd; border-radius: 8px; margin: 0 0 1rem; }
footer { padding: 1.5rem 1rem; text-align: center; background-color: #fbf0e8; }
footer p { margin: 0; }
```

