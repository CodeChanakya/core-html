# 14 · Responsive Landing Page

**Phase 06 · Structure and layout** &nbsp;|&nbsp; **Level:** Intermediate &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: Viewport meta, Mobile first, Media queries, clamp(), Fluid layout &nbsp;|&nbsp; Course material: Topic 31

---

## The problem

More than half of visits to most pages come from phones. A page that only works at desktop width is only half a page. Responsive design is one idea: write the page so the same HTML adapts to the width it finds.

This landing page starts as a single column for a phone, then adds a row layout and three side-by-side features from 700 pixels up.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-14.svg"><img alt="Flow of Project 14, Responsive Landing Page, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-14.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | Water in a bottle: the same water takes the shape of whatever holds it. One page, shaped by the width of the screen. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Media queries test the viewport; container queries test the parent. Prefer intrinsic layouts (auto-fit, flex-wrap, clamp) and keep media queries for real structural changes. |

<details>
<summary>Text version of the flow</summary>

1. **The viewport meta sets the starting width** (Input): Phones use their real width instead of pretending to be a desktop. (`meta viewport`)
2. **Write the narrow layout first** (Work): One column, stacked bar, text that scales with clamp(). (`base rules`)
3. **A media query adds the wide layout** (Check): From 700px up the bar becomes a row and the features sit three across. (`@media (min-width: 700px)`)
4. **Nothing may scroll sideways** (Work): A horizontal scrollbar on a phone is the clearest sign a layout is broken. (`noHScroll`)
5. **The same page at any width** (Result): Make the browser window narrow, then wide, and watch the layout change. (`three widths`)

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
  <title>Responsive Landing Page</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="topbar">
    <a class="logo" href="#top" id="top">Tealeaf</a>
    <div class="links">
      <a href="#features">Features</a>
      <a href="#pricing">Pricing</a>
      <a href="#contact">Contact</a>
    </div>
  </div>

  <div class="hero">
    <h1>Tea that arrives before the kettle boils</h1>
    <p>A small tea club with a fresh blend every month, delivered to your door.</p>
    <a class="cta" href="#pricing">See the plans</a>
  </div>

  <div class="section" id="features">
    <h2>Why Tealeaf</h2>
    <div class="features">
      <div class="feature"><h3>Fresh</h3><p>Packed within a week of drying.</p></div>
      <div class="feature"><h3>Small batches</h3><p>No blend is made more than once.</p></div>
      <div class="feature"><h3>Fair</h3><p>Growers are paid before the harvest.</p></div>
    </div>
  </div>

  <div class="section" id="pricing">
    <h2>Pricing</h2>
    <p>One plan: 12 euros a month, cancel any time.</p>
  </div>

  <div class="section" id="contact">
    <h2>Contact</h2>
    <p>Write to hello@example.com and we will reply within a day.</p>
  </div>
</body>
</html>
```

**style.css**

```css
/* Mobile first: the base rules are for a narrow screen, and wider screens add to them. */
* { box-sizing: border-box; }

body {
  margin: 0;
  font-family: system-ui, sans-serif;
  color: #1a1a1a;
  line-height: 1.5;
}

.topbar {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1rem;
  background-color: #123524;
  color: #ffffff;
}
.topbar a { color: #ffffff; }
.logo { font-weight: 800; font-size: 1.25rem; text-decoration: none; }
.links { display: flex; gap: 1rem; flex-wrap: wrap; }

.hero {
  padding: 3rem 1rem;
  background-color: #1f5a3a;
  color: #ffffff;
}
/* clamp(min, preferred, max): the size grows with the screen, between two limits. */
.hero h1 { font-size: clamp(1.75rem, 5vw, 3rem); margin: 0 0 1rem; max-width: 20ch; }
.cta {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background-color: #ffffff;
  color: #123524;
  font-weight: 700;
  border-radius: 8px;
  text-decoration: none;
}

.section { padding: 2rem 1rem; }
.section h2 { margin-top: 0; color: #123524; }

/* One column on a phone. */
.features { display: grid; gap: 1rem; }
.feature { padding: 1rem; background-color: #e8f3ec; border-radius: 8px; }
.feature h3 { margin-top: 0; }

/* From 700px wide: the bar becomes a row and the features sit side by side. */
@media (min-width: 700px) {
  .topbar { flex-direction: row; justify-content: space-between; align-items: center; padding: 1rem 3rem; }
  .hero { padding: 5rem 3rem; }
  .section { padding: 3rem; }
  .features { grid-template-columns: repeat(3, 1fr); }
}
```

## What every part does

| Code | What it does |
|---|---|
| `<meta name="viewport" ...>` | Required for any of this to work on a phone. Without it the phone draws the page at about 980 pixels wide and shrinks it. |
| `Mobile first` | The base rules describe the narrow layout, and media queries add rules for bigger screens. Narrow layouts are simpler, and a phone does not have to undo desktop rules. |
| `flex-direction: column` | On a phone the top bar stacks its logo and links. |
| `clamp(1.75rem, 5vw, 3rem)` | A fluid font size: never smaller than 1.75rem, never larger than 3rem, and 5 percent of the width in between. |
| `.features { display: grid; gap: 1rem; }` | With no columns declared, grid makes one column: the three features stack on a phone. |
| `@media (min-width: 700px)` | A media query. The rules inside apply only when the window is at least 700 pixels wide. Choose breakpoints where the content breaks, not at the sizes of particular devices. |
| `grid-template-columns: repeat(3, 1fr)` | Inside the query, the features become three columns. |
| `href="#features"` | Fragment links jump to ids on the same page, so one page can behave like a small site. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 1, 4 and 5 have solutions. Try them first.

## Next

Next: [15 Semantic Blog Page](../15-semantic-blog-page/README.md) gives the page structure that tools and people can navigate.
