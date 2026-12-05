# 24 · Fix the Inaccessible Page

**Phase 09 · Accessibility** &nbsp;|&nbsp; **Level:** Intermediate &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: Alt text, Heading order, Labels, Link text, Landmarks, lang and title &nbsp;|&nbsp; Course material: Topics 45 and 46

---

## The problem

Most accessibility failures are small and ordinary: a missing alt, a heading chosen for its size, a placeholder pretending to be a label, a link that says "click here". They are cheap to fix and they decide whether a page is usable with a screen reader, a keyboard or a zoomed screen.

This project gives you both sides. The page in index.html is the repaired version of a small library page, and it passes every check in this repo. The page it came from is exercises/start.html, with ten faults left in on purpose. Find them, fix them, and compare.html prove each repair: the language, the title, every image, the heading order, the labels, the contrast, the landmarks and the skip link.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-24.svg"><img alt="Flow of Project 24, Fix the Inaccessible Page, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-24.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A shop with a ramp, big signs and a person at the door: the same shop, but anyone can get in and find what they came for. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Automated tools cannot judge whether alt text is good, whether a link makes sense out of context or whether the focus order is logical. These checks prove the markup is correct; testing with a real screen reader, such as NVDA or VoiceOver, proves the experience is. |

<details>
<summary>Text version of the flow</summary>

1. **Start with a faulty page** (Input): exercises/start.html has ten ordinary faults, each of them common on real sites. (`start.html`)
2. **Fix the page-level things first** (Work): Language, title and zoom decide how the whole page is announced and shown. (`lang, title, viewport`)
3. **Fix the content** (Work): Alt text, heading order, link text, labels and a real button. (`alt, h1 to h2, label, button`)
4. **Let tools find what you missed** (Check): A validator catches structure; the accessibility audit in Chrome dev tools catches contrast and names. (`validator, audit`)
5. **A page anyone can use** (Result): Keyboard, screen reader, zoom and low vision all work. (`index.html`)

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
        <img src="images/books.svg" alt="A stack of three hardback books: green at the bottom, then yellow, then blue" width="240" height="160">
        <figcaption>Three new arrivals on the front desk.</figcaption>
      </figure>
      <p>Read the <a href="#join">full list of new titles in the newsletter</a>.</p>
      <img class="divider" src="images/divider.svg" alt="" width="240" height="12">
    </section>

    <section id="join" aria-labelledby="h-join">
      <h2 id="h-join">Join the newsletter</h2>
      <form action="pages/echo.html" method="get">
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

**style.css**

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

## What every part does

| Code | What it does |
|---|---|
| `<html lang="en">` | Tells screen readers which language to pronounce the page in. Without it, English text can be read with the wrong voice. |
| `<title>` | The first thing a screen reader announces and the text of the browser tab. Make it say what is on this page, not just "Page". |
| `viewport without user-scalable=no` | The original disabled zoom. People with low vision need to pinch and zoom, so never turn it off. |
| `<h1> then <h2>` | Headings are an outline, not a font size. One h1, then h2 for sections, and no skipped levels. Style the size with CSS. |
| `alt="A stack of three hardback books..."` | Says what the image shows, in the context of the page. Not "image of" and not the file name. |
| `alt=""` | An empty alt marks a decorative image, so a screen reader skips it. Leaving alt off is different: it reads the file name. |
| `<a>full list of new titles in the newsletter</a>` | Link text that still makes sense out of context. Screen reader users often pull up a list of all the links on a page. |
| `<label for="email">` | A visible, always-present label. A placeholder disappears as you type and is not a label. |
| `aria-describedby="email-hint"` | Reads the hint after the label, so the user hears both when the field gets focus. |
| `<button type="submit">` | A real button works with Enter, Space and Tab, and a screen reader knows it is a button. A div with onclick does none of that. |
| `<header> <nav> <main> <footer>` | Landmarks let a screen reader jump straight to the main content or the navigation. Give a second nav its own aria-label. |
| `.skip { top: -4rem } .skip:focus { top: 0.5rem }` | A skip link hides off screen until it gets keyboard focus, then jumps past the navigation to the main content. |
| `color: #4a5560 on white` | Contrast of about 7 to 1. WCAG asks for at least 4.5 to 1 for normal text. The original #aaaaaa on white is about 2.3 to 1. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 4, 5 and 6 have solutions. Try them first.

## Next

Next: [25 Keyboard Lab](../25-keyboard-lab/README.md) goes deeper into the first thing to test on any page: can you use it without a mouse?
