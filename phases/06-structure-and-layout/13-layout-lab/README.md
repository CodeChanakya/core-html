# 13 · Layout Lab

**Phase 06 · Structure and layout** &nbsp;|&nbsp; **Level:** Intermediate &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: float and clear, Flexbox, Grid, grid-template-areas &nbsp;|&nbsp; Course material: Topic 30

---

## The problem

Putting things where you want them is the part of web design that frustrates most beginners. It gets easier once you know that there are three tools and each has one job. Float wraps text around a picture. Flexbox lays items in a line, along one axis. Grid lays them in rows and columns, along two.

The lab uses all three on one page.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-13.svg"><img alt="Flow of Project 13, Layout Lab, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-13.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | Three ways to arrange a room: wrap text around a picture, line chairs up along one wall, or mark out a grid on the floor. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Flexbox and grid are layout modes, not properties of the children. The parent sets the mode and the children obey. Grid is two-dimensional, flexbox is content-driven in one dimension. |

<details>
<summary>Text version of the flow</summary>

1. **Pick the tool for the job** (Input): Float wraps text, flexbox arranges along one axis, grid arranges rows and columns. (`float, flex, grid`)
2. **Float moves one element aside** (Work): The image goes left and the text flows around, then a clear fix contains it. (`float, clear`)
3. **Flexbox shares one line** (Work): Items sit side by side and share space, spread by justify-content. (`display: flex`)
4. **Grid places in two directions** (Work): Columns are declared once, and rows appear as items fill them. Areas give regions names. (`display: grid`)
5. **Boxes where you expected** (Result): Look at the page: the cards share a row, and the sidebar sits beside the main area. (`browser window`)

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
  <title>Layout Lab</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Layout Lab</h1>
  <p>Three tools, three jobs. Float wraps text around a picture, flexbox lines things up in one direction, and grid arranges rows and columns together.</p>

  <h2>Float: text wraps around a picture</h2>
  <div class="float-demo">
    <img class="float-img" src="images/hills.svg" alt="Blue hills under a pale sky with a yellow sun" width="160" height="120">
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

**style.css**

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

## What every part does

| Code | What it does |
|---|---|
| `float: left` | Moves the element to the left and lets the text flow around it. The element leaves the normal flow, so its parent may collapse around it. |
| `clear: both` | Pushes an element below any floats. The ::after trick on the parent stretches it to contain the float. |
| `display: flex` | Makes the children flex items laid out in a row, along the main axis. |
| `justify-content: space-between` | Spreads items along the main axis, with the first at the start and the last at the end. |
| `align-items: center` | Aligns items across the other axis, here vertically. |
| `flex: 1` | Each card grows to take an equal share of the space. |
| `gap` | Space between items, for both flex and grid. Better than margins on the children. |
| `display: grid` | Makes the children grid items placed in rows and columns. |
| `grid-template-columns: repeat(3, 1fr)` | Three columns, each one fraction of the free space. Six cells fill two rows automatically. |
| `grid-template-areas` | Names the regions of the layout as a picture in text. Each element then picks its region with grid-area. The sidebar is a fixed 12rem and the main area takes the rest. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 1, 2 and 3 have solutions. Try them first.

## Next

Next: [14 Responsive Landing Page](../14-responsive-landing-page/README.md) makes a layout change with the screen.
