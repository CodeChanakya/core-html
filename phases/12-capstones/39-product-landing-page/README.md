# 39 · Product Landing Page

**Phase 12 · Capstones** &nbsp;|&nbsp; **Level:** Capstone &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: Capstone, picture, Grid, Lists, Call to action, Reduced motion &nbsp;|&nbsp; Course material: Capstone

---

## The problem

A landing page makes one offer and asks for one action. Everything on it either explains the offer or removes a reason not to act. The structure is simple, which is why it is a good test of whether the basics are sound.

Build a page for a made-up product. Give it a hero with a text side and a picture side that changes with the screen, a row of three reasons, a numbered list of steps, three pricing plans and a signup form. Use one clear button style, respect people who ask for less motion and keep every control reachable by keyboard.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-39.svg"><img alt="Flow of Project 39, Product Landing Page, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-39.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A shop sign with one door: it says what is sold, shows the price and has a single obvious way in. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Landing pages are measured: how far people scroll and how many reach the form. Plain HTML helps here because it loads fast, and speed alone raises how many people stay. |

<details>
<summary>Text version of the flow</summary>

1. **A visitor lands on the page** (Input): They decide in seconds whether it is for them. (`h1, hero`)
2. **They see the offer and the proof** (Work): Three reasons, three steps and three plans answer the usual questions. (`features, steps, plans`)
3. **The layout adapts** (Work): The picture swaps and the columns stack by screen width. (`picture, grid`)
4. **The form asks for the minimum** (Check): One email and one agreement, both required, with a hint. (`required, aria-describedby`)
5. **The signup reaches the echo page** (Result): The email and the consent appear as names and values. (`pages/echo.html`)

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
  <title>Pocket Notes | Notes that open instantly</title>
  <meta name="description" content="Pocket Notes is a fast notes app that works offline. Start free.">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="top">
    <a class="brand" href="#top">Pocket Notes</a>
    <nav aria-label="Main">
      <ul>
        <li><a href="#how">How it works</a></li>
        <li><a href="#pricing">Pricing</a></li>
        <li><a class="btn small" href="#start">Start free</a></li>
      </ul>
    </nav>
  </header>
  <main id="main">
    <section class="hero" id="top" aria-labelledby="h-hero">
      <div class="copy">
        <h1 id="h-hero">Notes that open instantly.</h1>
        <p>Pocket Notes is a small, fast notes app that works with no connection and never makes you wait for a spinner.</p>
        <a class="btn" href="#start">Start free</a>
        <p class="aside">No card needed.</p>
      </div>
      <picture>
        <source media="(min-width: 700px)" srcset="hero-wide.svg" width="520" height="360">
        <img id="hero" src="hero-narrow.svg" alt="A phone showing a short list of notes" width="320" height="220">
      </picture>
    </section>

    <section aria-labelledby="h-feat">
      <h2 id="h-feat">Why people keep it</h2>
      <ul class="features">
        <li><h3>Fast</h3><p>It opens in under a second on an old phone.</p></li>
        <li><h3>Offline</h3><p>Write on a train. Everything syncs when you are back.</p></li>
        <li><h3>Yours</h3><p>Export every note as plain text at any time.</p></li>
      </ul>
    </section>

    <section id="how" aria-labelledby="h-how">
      <h2 id="h-how">How it works</h2>
      <ol class="steps">
        <li>Open Pocket Notes. It starts before you finish blinking.</li>
        <li>Type a note. It saves as you write.</li>
        <li>Find it again with one search, even offline.</li>
      </ol>
    </section>

    <section id="pricing" aria-labelledby="h-price">
      <h2 id="h-price">Pricing</h2>
      <div class="plans">
        <article class="plan">
          <h3>Free</h3>
          <p class="price">$0<span> a month</span></p>
          <ul>
            <li>100 notes</li>
            <li>Search</li>
            <li>One device</li>
          </ul>
          <a class="btn secondary" href="#start">Choose Free</a>
        </article>
        <article class="plan featured">
          <p class="flag">Most chosen</p>
          <h3>Plus</h3>
          <p class="price">$4<span> a month</span></p>
          <ul>
            <li>Unlimited notes</li>
            <li>Search and tags</li>
            <li>Three devices</li>
          </ul>
          <a class="btn" href="#start">Choose Plus</a>
        </article>
        <article class="plan">
          <h3>Team</h3>
          <p class="price">$9<span> a month</span></p>
          <ul>
            <li>Everything in Plus</li>
            <li>Shared folders</li>
            <li>Ten people</li>
          </ul>
          <a class="btn secondary" href="#start">Choose Team</a>
        </article>
      </div>
    </section>

    <section id="start" aria-labelledby="h-start">
      <h2 id="h-start">Start free</h2>
      <form action="pages/echo.html" method="get">
        <p>
          <label for="email">Email address</label>
          <input type="email" id="email" name="email" autocomplete="email" aria-describedby="email-hint" required>
          <span id="email-hint" class="hint">We send one message to confirm. Nothing else.</span>
        </p>
        <p>
          <label class="choice"><input type="checkbox" name="consent" value="yes" required> I agree to the terms of use</label>
        </p>
        <button type="submit" class="btn">Create my account</button>
      </form>
    </section>
  </main>
  <footer>
    <p>Pocket Notes is a made-up product used to teach page building.</p>
  </footer>
</body>
</html>
```

**style.css**

```css
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } * { transition: none !important; } }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.6; }
img { max-width: 100%; height: auto; display: block; }
a { color: #0b5cad; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
.skip { position: absolute; left: 0.5rem; top: -4rem; background-color: #ffffff; color: #1a1a1a; padding: 0.5rem 1rem; border: 2px solid #1a1a1a; z-index: 10; }
.skip:focus { top: 0.5rem; }

.top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem 1rem; padding: 0.75rem 1rem; border-bottom: 1px solid #c4ccd4; }
.brand { font-weight: 800; font-size: 1.25rem; color: #1a1a1a; text-decoration: none; }
.top ul { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem; list-style: none; margin: 0; padding: 0; }

main { max-width: 62rem; margin: 0 auto; padding: 0 1rem; }
section { padding: 2rem 0; scroll-margin-top: 4rem; }
h1 { font-size: clamp(2rem, 7vw, 3.5rem); line-height: 1.1; margin: 0 0 1rem; }
h2 { margin-top: 0; font-size: 1.75rem; }
.hero { display: grid; grid-template-columns: 1fr; gap: 1.5rem; align-items: center; padding: 2.5rem 0; }
@media (min-width: 700px) { .hero { grid-template-columns: 1fr 1fr; } }
.hero p { font-size: 1.15rem; }
.aside { font-size: 0.95rem; color: #4a5560; }

.btn { display: inline-block; font: inherit; font-weight: 600; padding: 0.6rem 1.25rem; background-color: #0b5cad; color: #ffffff; border: 2px solid #0b5cad; border-radius: 8px; text-decoration: none; cursor: pointer; transition: background-color 0.2s; }
.btn:hover { background-color: #08407a; border-color: #08407a; }
.btn.secondary { background-color: #ffffff; color: #0b5cad; }
.btn.small { padding: 0.3rem 0.9rem; }

.features, .steps { padding: 0; margin: 0; }
.features { list-style: none; display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 1rem; }
.features li { background-color: #eef4fb; border-radius: 10px; padding: 1rem; }
.features h3 { margin: 0 0 0.25rem; }
.steps { padding-left: 1.5rem; }
.steps li { margin-bottom: 0.5rem; }

.plans { display: grid; grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr)); gap: 1rem; align-items: stretch; }
.plan { border: 2px solid #c4ccd4; border-radius: 12px; padding: 1.25rem; display: flex; flex-direction: column; gap: 0.5rem; }
.plan.featured { border-color: #0b5cad; }
.plan h3 { margin: 0; }
.plan ul { padding-left: 1.25rem; margin: 0 0 auto; }
.price { font-size: 2.25rem; font-weight: 800; margin: 0; }
.price span { font-size: 1rem; font-weight: 400; }
.flag { margin: 0; font-weight: 700; color: #08407a; }

form { max-width: 28rem; }
label { display: block; font-weight: 600; margin-bottom: 0.25rem; }
.choice { font-weight: 400; display: flex; align-items: center; gap: 0.5rem; }
input[type="email"] { width: 100%; font: inherit; padding: 0.5rem 0.6rem; border: 2px solid #4a5560; border-radius: 6px; }
input[type="checkbox"] { width: 1.25rem; height: 1.25rem; }
.hint { display: block; font-size: 0.9rem; color: #4a5560; margin-top: 0.25rem; }
footer { padding: 1.5rem 1rem; text-align: center; background-color: #eef4fb; }
footer p { margin: 0; }
```

## What every part does

| Code | What it does |
|---|---|
| `<picture> with <source media>` | Chooses a different image file by screen width. The img inside is the fallback and carries the alt text. |
| `<img width height>` | The size reserves space, so nothing jumps when the picture arrives. CSS makes it shrink with height: auto. |
| `grid-template-columns: 1fr 1fr in a media query` | One column on a phone, two columns from 700 pixels up. |
| `<ol class="steps">` | An ordered list, because the steps have an order. The browser numbers it. |
| `class="plan featured"` | A modifier class: the same card, with one different border. The words "Most chosen" carry the meaning, not only the colour. |
| `repeat(auto-fit, minmax(13rem, 1fr))` | Plans sit side by side when there is room and stack when there is not. |
| `flex-direction: column; margin: 0 0 auto` | Pushes the button of each plan to the bottom, so the buttons line up whatever the list length. |
| `aria-describedby="email-hint"` | Reads the hint text after the label when the field gets focus. |
| `@media (prefers-reduced-motion: reduce)` | Turns off smooth scrolling and transitions for people who asked their system for less motion. |
| `<a class="btn" href="#start">` | A link styled as a button, because it goes to a place on the page. A control that does something is a button; one that goes somewhere is a link. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 3 and 4 have solutions. Try them first.

## Next

Next: [40 Documentation Site](../40-documentation-site/README.md) is several pages that share a layout and link to each other.
