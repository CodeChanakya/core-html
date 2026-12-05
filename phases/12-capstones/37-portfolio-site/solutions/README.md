# Solutions · Project 37 · Portfolio Site

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 3: A green accent

File: [`ex03.html`](ex03.html) and [`ex03.css`](ex03.css)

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
          <img src="../work-1.svg" alt="" width="320" height="180" loading="lazy">
          <h3>Bus Tracker</h3>
          <p>A live map of the 42 route with arrival times, built with plain HTML, CSS and a small script.</p>
          <a href="#contact">Ask about Bus Tracker<span class="visually-hidden"> project</span></a>
        </article>
        <article class="card">
          <img src="../work-2.svg" alt="" width="320" height="180" loading="lazy">
          <h3>Recipe Box</h3>
          <p>A searchable recipe collection that works offline and prints cleanly.</p>
          <a href="#contact">Ask about Recipe Box<span class="visually-hidden"> project</span></a>
        </article>
        <article class="card">
          <img src="../work-3.svg" alt="" width="320" height="180" loading="lazy">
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
      <form action="../pages/echo.html" method="get">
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

Styles:

```css
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.6; }
img { max-width: 100%; height: auto; display: block; }
a { color: #1b6b3a; }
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
.btn { display: inline-block; font: inherit; font-weight: 600; padding: 0.6rem 1.25rem; background-color: #1b6b3a; color: #ffffff; border: 2px solid #1b6b3a; border-radius: 8px; text-decoration: none; cursor: pointer; }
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

## Exercise 4: A fourth project

File: [`ex04.html`](ex04.html) and [`ex04.css`](ex04.css)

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
          <img src="../work-1.svg" alt="" width="320" height="180" loading="lazy">
          <h3>Bus Tracker</h3>
          <p>A live map of the 42 route with arrival times, built with plain HTML, CSS and a small script.</p>
          <a href="#contact">Ask about Bus Tracker<span class="visually-hidden"> project</span></a>
        </article>
        <article class="card">
          <img src="../work-2.svg" alt="" width="320" height="180" loading="lazy">
          <h3>Recipe Box</h3>
          <p>A searchable recipe collection that works offline and prints cleanly.</p>
          <a href="#contact">Ask about Recipe Box<span class="visually-hidden"> project</span></a>
        </article>
        <article class="card">
          <img src="../work-3.svg" alt="" width="320" height="180" loading="lazy">
          <h3>Quiet Timer</h3>
          <p>A focus timer with a keyboard shortcut for every action and no sound unless asked.</p>
          <a href="#contact">Ask about Quiet Timer<span class="visually-hidden"> project</span></a>
        </article>
        <article class="card">
          <img src="../work-3.svg" alt="" width="320" height="180" loading="lazy">
          <h3>Weather Strip</h3>
          <p>A one-line forecast that fits in a corner of the screen and reads aloud well.</p>
          <a href="#contact">Ask about Weather Strip<span class="visually-hidden"> project</span></a>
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
      <form action="../pages/echo.html" method="get">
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

Styles:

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

