# 38 · Event Page

**Phase 12 · Capstones** &nbsp;|&nbsp; **Level:** Capstone &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: Capstone, time, Tables, details, Form controls, address &nbsp;|&nbsp; Course material: Capstone

---

## The problem

An event page has one job: tell a person when, where and how to come, and let them sign up. It uses more kinds of element than a portfolio does: dates and times, a schedule table, an address, questions that fold open, and a form with radio buttons, a menu and a checkbox.

Build a page for a one-day meetup. Mark every date and time with the time element, put the schedule in a real table with a caption and headers, give the venue an address element, fold the questions away with details and make the registration form complete.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-38.svg"><img alt="Flow of Project 38, Event Page, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-38.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A notice board outside a hall: when, where, what is on, and a sign-up sheet at the bottom. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Event pages can also carry JSON-LD with an Event type, so a search engine can show the date and place in its results. The same facts, written once for people and once for machines. |

<details>
<summary>Text version of the flow</summary>

1. **A visitor wants to attend** (Input): They need the date, the place and the price quickly. (`time, dl, address`)
2. **They read the schedule** (Work): A table with headers lets a reader, or a screen reader, find a time and a room. (`table, th scope`)
3. **They open the questions** (Work): Folded answers keep the page short without hiding anything from search. (`details, summary`)
4. **The form checks itself** (Check): Required fields and the email type catch mistakes first. (`required, type="email"`)
5. **The choices reach the echo page** (Result): Ticket, track and details appear as names and values. (`pages/echo.html`)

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
      <form action="pages/echo.html" method="get">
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

**style.css**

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

## What every part does

| Code | What it does |
|---|---|
| `<time datetime="2027-03-14">` | The text is for people. The datetime value is for machines, in a fixed format, so calendars and search engines can read it. |
| `<dl class="facts">` | A description list: a term and its value. It fits facts such as Where and Price. |
| `<caption>` | The title of a table. A screen reader reads it when it reaches the table. |
| `<th scope="col"> and <th scope="row">` | Say which cells are headers for the column below and for the row beside. A screen reader reads the header with each cell. |
| `<div class="scroll" tabindex="0">` | Lets a wide table scroll sideways inside its own box instead of pushing the whole page wider. tabindex makes the box reachable by keyboard. |
| `<address>` | Contact or location details for the page. The browser keeps the line breaks you write with br. |
| `<details> and <summary>` | A folding block with no script. The summary is the always-visible line, and the open attribute is added when it is open. |
| `<fieldset> and <legend>` | Group related controls. The legend names the group, so "Standard" is announced with "Ticket". |
| `<input type="radio" name="ticket">` | Radio buttons that share a name are one choice: selecting one clears the others. |
| `<select> and <option>` | A menu. The value of the chosen option is what gets sent. |
| `<input type="checkbox">` | Sent only when ticked. An unticked box leaves no trace in the echo page. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 3 and 4 have solutions. Try them first.

## Next

Next: [39 Product Landing Page](../39-product-landing-page/README.md) is a page that makes one clear offer and asks for one action.
