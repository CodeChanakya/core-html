# Solutions · Project 14 · Responsive Landing Page

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 1: A fourth feature

File: [`ex01.html`](ex01.html) and [`ex01.css`](ex01.css)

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
      <div class="feature"><h3>Simple</h3><p>Skip or pause with one click.</p></div>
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

Styles:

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

## Exercise 4: Four columns from 1000px

File: [`ex04.html`](ex04.html) and [`ex04.css`](ex04.css)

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
      <div class="feature"><h3>Simple</h3><p>Skip or pause with one click.</p></div>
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

Styles:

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

@media (min-width: 1000px) {
  .features { grid-template-columns: repeat(4, 1fr); }
}
```

## Exercise 5: auto-fit columns

File: [`ex05.html`](ex05.html) and [`ex05.css`](ex05.css)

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

Styles:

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
.features { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); }
.feature { padding: 1rem; background-color: #e8f3ec; border-radius: 8px; }
.feature h3 { margin-top: 0; }

/* From 700px wide: the bar becomes a row and the features sit side by side. */
@media (min-width: 700px) {
  .topbar { flex-direction: row; justify-content: space-between; align-items: center; padding: 1rem 3rem; }
  .hero { padding: 5rem 3rem; }
  .section { padding: 3rem; }
}
```

