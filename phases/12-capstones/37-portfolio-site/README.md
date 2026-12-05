# 37 · Portfolio Site

**Phase 12 · Capstones** &nbsp;|&nbsp; **Level:** Capstone &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: Capstone, Landmarks, Skip link, Responsive grid, Form &nbsp;|&nbsp; Course material: Capstone

---

## The problem

This is the first of five capstones: a complete page that uses things from every phase. A portfolio is the page most people build first and the one with the most to get right, because it has to work for a visitor with a keyboard, a screen reader, a small phone or a slow connection.

Build one page with a skip link, a header with navigation, a hero, three project cards, an about section and a contact form. Use landmarks and one h1, make the layout reflow without sideways scrolling, and send the form to the echo page.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-37.svg"><img alt="Flow of Project 37, Portfolio Site, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-37.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A shop front with a clear sign, a door for every visitor, and a counter where people can leave a note. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | A real portfolio adds a build step for images, a proper form backend and a performance budget. The structure you made here does not change. That is why plain HTML is a good place to start. |

<details>
<summary>Text version of the flow</summary>

1. **A visitor arrives** (Input): By mouse, keyboard, touch or screen reader, on any screen width. (`skip link, nav`)
2. **The page gives a way around** (Work): Landmarks, one h1 and headings let people jump to what they want. (`header, main, section`)
3. **The layout adapts** (Work): The grid, the flexible heading and wrapping navigation hold from 320 pixels up. (`grid, clamp, flex`)
4. **The form checks itself** (Check): Labels, required and type="email" catch mistakes before sending. (`form, label`)
5. **The message reaches the echo page** (Result): Every field name and value appears, as text. (`pages/echo.html`)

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
  <title>Sam Patel | Front-end developer</title>
  <meta name="description" content="Portfolio of Sam Patel, a front-end developer who builds fast, accessible pages with plain HTML and CSS.">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="top">
    <a class="brand" href="#top">Sam Patel</a>
    <nav aria-label="Main">
      <ul>
        <li><a href="#work">Work</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  </header>
  <main id="main">
    <section class="hero" id="top" aria-labelledby="h-hero">
      <h1 id="h-hero">I build fast pages that everyone can use.</h1>
      <p>Front-end developer with a love for plain HTML, careful CSS and pages that work on a slow phone as well as a new laptop.</p>
      <a class="btn" href="#work">See my work</a>
    </section>

    <section id="work" aria-labelledby="h-work">
      <h2 id="h-work">Selected work</h2>
      <div class="cards">
        <article class="card">
          <img src="work-1.svg" alt="" width="320" height="180" loading="lazy">
          <h3>Bus Tracker</h3>
          <p>A live map of the 42 route with arrival times, built with plain HTML, CSS and a small script.</p>
          <a href="#contact">Ask about Bus Tracker<span class="visually-hidden"> project</span></a>
        </article>
        <article class="card">
          <img src="work-2.svg" alt="" width="320" height="180" loading="lazy">
          <h3>Recipe Box</h3>
          <p>A searchable recipe collection that works offline and prints cleanly.</p>
          <a href="#contact">Ask about Recipe Box<span class="visually-hidden"> project</span></a>
        </article>
        <article class="card">
          <img src="work-3.svg" alt="" width="320" height="180" loading="lazy">
          <h3>Quiet Timer</h3>
          <p>A focus timer with a keyboard shortcut for every action and no sound unless asked.</p>
          <a href="#contact">Ask about Quiet Timer<span class="visually-hidden"> project</span></a>
        </article>
      </div>
    </section>

    <section id="about" aria-labelledby="h-about">
      <h2 id="h-about">About me</h2>
      <p>I started with a single page that said hello and never stopped. I care about readable markup, good contrast and forms that explain themselves.</p>
      <ul class="skills">
        <li>HTML</li>
        <li>CSS</li>
        <li>Accessibility</li>
        <li>Performance</li>
      </ul>
    </section>

    <section id="contact" aria-labelledby="h-contact">
      <h2 id="h-contact">Get in touch</h2>
      <form action="pages/echo.html" method="get">
        <p>
          <label for="name">Your name</label>
          <input type="text" id="name" name="name" autocomplete="name" required>
        </p>
        <p>
          <label for="email">Email address</label>
          <input type="email" id="email" name="email" autocomplete="email" required>
        </p>
        <p>
          <label for="message">Message</label>
          <textarea id="message" name="message" rows="5" required></textarea>
        </p>
        <button type="submit" class="btn">Send message</button>
      </form>
    </section>
  </main>
  <footer>
    <p>&copy; 2026 Sam Patel. Built with plain HTML and CSS.</p>
  </footer>
</body>
</html>
```

**style.css**

```css
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.6; }
img { max-width: 100%; height: auto; display: block; }
a { color: #1a56b0; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

.skip { position: absolute; left: 0.5rem; top: -4rem; background-color: #ffffff; color: #1a1a1a; padding: 0.5rem 1rem; border: 2px solid #1a1a1a; z-index: 10; }
.skip:focus { top: 0.5rem; }

.top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem 1rem; padding: 0.75rem 1rem; background-color: #0b2545; }
.brand { color: #ffffff; font-weight: 700; font-size: 1.25rem; text-decoration: none; }
.top ul { display: flex; flex-wrap: wrap; gap: 1rem; list-style: none; margin: 0; padding: 0; }
.top ul a { color: #ffffff; }

main { max-width: 60rem; margin: 0 auto; padding: 0 1rem; }
section { padding: 2rem 0; scroll-margin-top: 4rem; }
h1 { font-size: clamp(1.75rem, 5vw, 3rem); line-height: 1.2; margin: 0 0 1rem; }
h2 { color: #0b2545; margin-top: 0; }
.hero { padding: 3rem 0; }
.hero p { max-width: 36rem; font-size: 1.15rem; }
.btn { display: inline-block; font: inherit; font-weight: 600; padding: 0.6rem 1.25rem; background-color: #1a56b0; color: #ffffff; border: 2px solid #1a56b0; border-radius: 8px; text-decoration: none; cursor: pointer; }
.btn:hover { background-color: #0b2545; border-color: #0b2545; }

.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr)); gap: 1rem; }
.card { border: 1px solid #c4ccd4; border-radius: 10px; padding: 1rem; background-color: #ffffff; }
.card h3 { margin: 0.75rem 0 0.25rem; }
.card img { border-radius: 6px; background-color: #e8eef7; }

.skills { display: flex; flex-wrap: wrap; gap: 0.5rem; list-style: none; padding: 0; }
.skills li { padding: 0.25rem 0.75rem; background-color: #e8eef7; border-radius: 999px; }

form { max-width: 32rem; }
label { display: block; font-weight: 600; margin-bottom: 0.25rem; }
input, textarea { width: 100%; font: inherit; padding: 0.5rem 0.6rem; border: 2px solid #4a5560; border-radius: 6px; }
footer { padding: 1.5rem 1rem; text-align: center; background-color: #f1f4f8; }
footer p { margin: 0; }
```

## What every part does

| Code | What it does |
|---|---|
| `<a class="skip" href="#main">` | The first link on the page. It is hidden until it gets keyboard focus, then lets a keyboard user jump past the navigation. |
| `<nav aria-label="Main">` | A navigation landmark. The label tells a screen reader user which navigation it is. |
| `<section aria-labelledby="h-work">` | A region named by its own heading, so it appears in the landmark list. |
| `<img alt="" loading="lazy">` | The card pictures are decoration, so alt is empty. They sit below the first screen, so they load lazily and have a size. |
| `repeat(auto-fit, minmax(15rem, 1fr))` | A grid that fits as many columns of at least 15rem as the width allows. No media query is needed. |
| `clamp(1.75rem, 5vw, 3rem)` | A heading size that grows with the screen, with a floor and a ceiling. |
| `scroll-margin-top` | Leaves room above a section when a link jumps to it, so the header does not cover its heading. |
| `.visually-hidden` | Hides text from the eye but not from a screen reader. The link text "Ask about Bus Tracker project" needs the extra word. |
| `required, type="email", autocomplete` | The browser checks the form before sending and can fill in the name and address. |
| `<form action="pages/echo.html" method="get">` | Sends the fields to the echo page, which only shows what would have been sent. |
| `:focus-visible` | A thick outline for keyboard focus that stays clear of mouse clicks. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 3 and 4 have solutions. Try them first.

## Next

Next: [38 Event Page](../38-event-page/README.md) is a page about one occasion, with a schedule, a table and a map.
