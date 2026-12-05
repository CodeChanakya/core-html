# Solutions · Project 13 · Layout Lab

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 1: Float right

File: [`ex01.html`](ex01.html) and [`ex01.css`](ex01.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Layout Lab</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Layout Lab</h1>
  <p>Three tools, three jobs. Float wraps text around a picture, flexbox lines things up in one direction, and grid arranges rows and columns together.</p>

  <h2>Float: text wraps around a picture</h2>
  <div class="float-demo">
    <img class="float-img" src="../images/hills.svg" alt="Blue hills under a pale sky with a yellow sun" width="160" height="120">
    <p>Float was invented to let text flow around a picture, as in a magazine. It was later pushed into building whole page layouts, which it was never made for. Today it is the right tool for exactly this job and not much else.</p>
  </div>

  <h2>Flexbox: one direction</h2>
  <div class="flex-row">
    <span>Logo</span>
    <span>Home</span>
    <span>About</span>
    <span>Contact</span>
  </div>
  <div class="cards-flex">
    <div class="card">Card one</div>
    <div class="card">Card two</div>
    <div class="card">Card three</div>
  </div>

  <h2>Grid: rows and columns</h2>
  <div class="grid">
    <div class="cell">1</div>
    <div class="cell">2</div>
    <div class="cell">3</div>
    <div class="cell">4</div>
    <div class="cell">5</div>
    <div class="cell">6</div>
  </div>

  <h2>Grid areas: a page layout</h2>
  <div class="layout">
    <div class="area-header">Header</div>
    <div class="area-side">Sidebar</div>
    <div class="area-main">Main content</div>
    <div class="area-footer">Footer</div>
  </div>
</body>
</html>
```

Styles:

```css
body {
  font-family: system-ui, sans-serif;
  color: #1a1a1a;
  max-width: 44rem;
  margin: 2rem auto;
  padding: 0 1rem;
  line-height: 1.5;
}
* { box-sizing: border-box; }
h1, h2 { color: #0b3d5c; }

/* FLOAT: the image moves left, and the text flows around it. */
.float-img { float: right; margin: 0 0 0.5rem 1rem; }
/* A float takes its box out of the flow, so the parent needs to be told to contain it. */
.float-demo::after { content: ""; display: block; clear: both; }

/* FLEX: one axis. justify-content spreads items along it. */
.flex-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1rem;
  background-color: #0b3d5c;
  color: #ffffff;
}
.cards-flex { display: flex; gap: 1rem; margin-top: 1rem; }
.card {
  flex: 1;
  padding: 1rem;
  background-color: #dbe9f4;
  border: 1px solid #5b8db8;
  text-align: center;
}

/* GRID: two axes. repeat(3, 1fr) makes three equal columns. */
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}
.cell {
  padding: 1rem;
  background-color: #d9f0e3;
  border: 1px solid #4c9a6a;
  text-align: center;
}

/* GRID AREAS: name the regions, then place elements in them. */
.layout {
  display: grid;
  grid-template-columns: 12rem 1fr;
  grid-template-areas:
    "header header"
    "side   main"
    "footer footer";
  gap: 0.5rem;
}
.layout > div { padding: 1rem; background-color: #f0e6d2; border: 1px solid #b59a5b; }
.area-header { grid-area: header; }
.area-side { grid-area: side; }
.area-main { grid-area: main; }
.area-footer { grid-area: footer; }
```

## Exercise 2: A fourth card

File: [`ex02.html`](ex02.html) and [`ex02.css`](ex02.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Layout Lab</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Layout Lab</h1>
  <p>Three tools, three jobs. Float wraps text around a picture, flexbox lines things up in one direction, and grid arranges rows and columns together.</p>

  <h2>Float: text wraps around a picture</h2>
  <div class="float-demo">
    <img class="float-img" src="../images/hills.svg" alt="Blue hills under a pale sky with a yellow sun" width="160" height="120">
    <p>Float was invented to let text flow around a picture, as in a magazine. It was later pushed into building whole page layouts, which it was never made for. Today it is the right tool for exactly this job and not much else.</p>
  </div>

  <h2>Flexbox: one direction</h2>
  <div class="flex-row">
    <span>Logo</span>
    <span>Home</span>
    <span>About</span>
    <span>Contact</span>
  </div>
  <div class="cards-flex">
    <div class="card">Card one</div>
    <div class="card">Card two</div>
    <div class="card">Card three</div>
    <div class="card">Card four</div>
  </div>

  <h2>Grid: rows and columns</h2>
  <div class="grid">
    <div class="cell">1</div>
    <div class="cell">2</div>
    <div class="cell">3</div>
    <div class="cell">4</div>
    <div class="cell">5</div>
    <div class="cell">6</div>
  </div>

  <h2>Grid areas: a page layout</h2>
  <div class="layout">
    <div class="area-header">Header</div>
    <div class="area-side">Sidebar</div>
    <div class="area-main">Main content</div>
    <div class="area-footer">Footer</div>
  </div>
</body>
</html>
```

Styles:

```css
body {
  font-family: system-ui, sans-serif;
  color: #1a1a1a;
  max-width: 44rem;
  margin: 2rem auto;
  padding: 0 1rem;
  line-height: 1.5;
}
* { box-sizing: border-box; }
h1, h2 { color: #0b3d5c; }

/* FLOAT: the image moves left, and the text flows around it. */
.float-img { float: left; margin: 0 1rem 0.5rem 0; }
/* A float takes its box out of the flow, so the parent needs to be told to contain it. */
.float-demo::after { content: ""; display: block; clear: both; }

/* FLEX: one axis. justify-content spreads items along it. */
.flex-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1rem;
  background-color: #0b3d5c;
  color: #ffffff;
}
.cards-flex { display: flex; gap: 1rem; margin-top: 1rem; }
.card {
  flex: 1;
  padding: 1rem;
  background-color: #dbe9f4;
  border: 1px solid #5b8db8;
  text-align: center;
}

/* GRID: two axes. repeat(3, 1fr) makes three equal columns. */
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}
.cell {
  padding: 1rem;
  background-color: #d9f0e3;
  border: 1px solid #4c9a6a;
  text-align: center;
}

/* GRID AREAS: name the regions, then place elements in them. */
.layout {
  display: grid;
  grid-template-columns: 12rem 1fr;
  grid-template-areas:
    "header header"
    "side   main"
    "footer footer";
  gap: 0.5rem;
}
.layout > div { padding: 1rem; background-color: #f0e6d2; border: 1px solid #b59a5b; }
.area-header { grid-area: header; }
.area-side { grid-area: side; }
.area-main { grid-area: main; }
.area-footer { grid-area: footer; }
```

## Exercise 3: Four columns

File: [`ex03.html`](ex03.html) and [`ex03.css`](ex03.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Layout Lab</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Layout Lab</h1>
  <p>Three tools, three jobs. Float wraps text around a picture, flexbox lines things up in one direction, and grid arranges rows and columns together.</p>

  <h2>Float: text wraps around a picture</h2>
  <div class="float-demo">
    <img class="float-img" src="../images/hills.svg" alt="Blue hills under a pale sky with a yellow sun" width="160" height="120">
    <p>Float was invented to let text flow around a picture, as in a magazine. It was later pushed into building whole page layouts, which it was never made for. Today it is the right tool for exactly this job and not much else.</p>
  </div>

  <h2>Flexbox: one direction</h2>
  <div class="flex-row">
    <span>Logo</span>
    <span>Home</span>
    <span>About</span>
    <span>Contact</span>
  </div>
  <div class="cards-flex">
    <div class="card">Card one</div>
    <div class="card">Card two</div>
    <div class="card">Card three</div>
  </div>

  <h2>Grid: rows and columns</h2>
  <div class="grid">
    <div class="cell">1</div>
    <div class="cell">2</div>
    <div class="cell">3</div>
    <div class="cell">4</div>
    <div class="cell">5</div>
    <div class="cell">6</div>
  </div>

  <h2>Grid areas: a page layout</h2>
  <div class="layout">
    <div class="area-header">Header</div>
    <div class="area-side">Sidebar</div>
    <div class="area-main">Main content</div>
    <div class="area-footer">Footer</div>
  </div>
</body>
</html>
```

Styles:

```css
body {
  font-family: system-ui, sans-serif;
  color: #1a1a1a;
  max-width: 44rem;
  margin: 2rem auto;
  padding: 0 1rem;
  line-height: 1.5;
}
* { box-sizing: border-box; }
h1, h2 { color: #0b3d5c; }

/* FLOAT: the image moves left, and the text flows around it. */
.float-img { float: left; margin: 0 1rem 0.5rem 0; }
/* A float takes its box out of the flow, so the parent needs to be told to contain it. */
.float-demo::after { content: ""; display: block; clear: both; }

/* FLEX: one axis. justify-content spreads items along it. */
.flex-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1rem;
  background-color: #0b3d5c;
  color: #ffffff;
}
.cards-flex { display: flex; gap: 1rem; margin-top: 1rem; }
.card {
  flex: 1;
  padding: 1rem;
  background-color: #dbe9f4;
  border: 1px solid #5b8db8;
  text-align: center;
}

/* GRID: two axes. repeat(3, 1fr) makes three equal columns. */
.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
}
.cell {
  padding: 1rem;
  background-color: #d9f0e3;
  border: 1px solid #4c9a6a;
  text-align: center;
}

/* GRID AREAS: name the regions, then place elements in them. */
.layout {
  display: grid;
  grid-template-columns: 12rem 1fr;
  grid-template-areas:
    "header header"
    "side   main"
    "footer footer";
  gap: 0.5rem;
}
.layout > div { padding: 1rem; background-color: #f0e6d2; border: 1px solid #b59a5b; }
.area-header { grid-area: header; }
.area-side { grid-area: side; }
.area-main { grid-area: main; }
.area-footer { grid-area: footer; }
```

