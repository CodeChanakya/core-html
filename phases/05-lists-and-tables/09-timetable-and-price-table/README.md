# 09 · Timetable and Price Table

**Phase 05 · Lists and tables** &nbsp;|&nbsp; **Level:** Beginner &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: table, tr, td, th, caption, thead, tbody, tfoot, scope, colspan and rowspan &nbsp;|&nbsp; Course material: Topics 22 and 23

---

## The problem

Tables are the right element for data with two dimensions: a schedule, a price list, a comparison. They are the wrong element for page layout, which is a job for CSS.

Two tables give you both common shapes. The timetable has headers along the top and down the side, plus one cell that spans two columns. The price table has a footer row and a cell that spans two rows. In both, every header says what it is a header for, so a screen reader can announce "Room B, 09:00, Git for beginners" when you move to a cell.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-09.svg"><img alt="Flow of Project 09, Timetable and Price Table, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-09.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A train timetable: names down the side, times along the top, and each cell makes sense only with both of them. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Browsers build an accessibility table model from th, scope, colspan and rowspan. Complex tables with several header levels need the headers attribute or should be split into simpler tables. |

<details>
<summary>Text version of the flow</summary>

1. **You lay the data on a grid** (Input): Rows for one thing each, columns for one kind of value, and a caption naming the table. (`table, caption`)
2. **Header cells name their direction** (Work): th with scope="col" heads a column, and th with scope="row" heads a row. (`th scope`)
3. **Spans merge cells** (Check): colspan joins columns and rowspan joins rows. The rows around it have fewer td cells. (`colspan, rowspan`)
4. **CSS tidies the grid** (Work): border-collapse merges borders and nth-child stripes the body rows. (`border-collapse`)
5. **Two tables you can navigate by header** (Result): A screen reader says the row and column header with every cell. (`browser window`)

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
  <title>Timetable and Price Table</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Timetable and Price Table</h1>
  <p>Two tables for a one-day workshop. A table is for data that has rows and columns, and every cell should be understood by its row and its column.</p>

  <h2>Timetable</h2>
  <table class="timetable">
    <caption>Workshop timetable, Saturday</caption>
    <thead>
      <tr>
        <th scope="col">Time</th>
        <th scope="col">Room A</th>
        <th scope="col">Room B</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">09:00</th>
        <td>HTML basics</td>
        <td>Git for beginners</td>
      </tr>
      <tr>
        <th scope="row">10:30</th>
        <td colspan="2">Break, tea and snacks</td>
      </tr>
      <tr>
        <th scope="row">11:00</th>
        <td>Forms</td>
        <td>Command line tour</td>
      </tr>
    </tbody>
  </table>

  <h2>Prices</h2>
  <table class="prices">
    <caption>Ticket prices in rupees</caption>
    <thead>
      <tr>
        <th scope="col">Ticket</th>
        <th scope="col">Price</th>
        <th scope="col">Includes</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Student</th>
        <td>500</td>
        <td rowspan="2">Lunch and notes</td>
      </tr>
      <tr>
        <th scope="row">Standard</th>
        <td>900</td>
      </tr>
    </tbody>
    <tfoot>
      <tr>
        <th scope="row">Group of ten</th>
        <td colspan="2">7,000 for the group</td>
      </tr>
    </tfoot>
  </table>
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
}

h1, h2 { color: #0b3d5c; }

/* Collapse the double borders between cells into one. */
table {
  border-collapse: collapse;
  width: 100%;
  margin-bottom: 1.5rem;
}

caption {
  text-align: left;
  font-weight: 700;
  padding: 0.5rem 0;
}

th, td {
  border: 1px solid #8a97a3;
  padding: 0.5rem 0.75rem;
  text-align: left;
}

/* Column headers get a tinted background; row headers stay plain. */
thead th { background-color: #dbe9f4; }

/* Stripe every second body row so the eye can follow it across. */
tbody tr:nth-child(even) { background-color: #f3f6f9; }

tfoot th, tfoot td { background-color: #f0e6d2; }
```

## What every part does

| Code | What it does |
|---|---|
| `<table>` | The whole table. It contains rows, and each row contains cells. |
| `<caption>` | The title of the table. It is the first child of table, and screen readers announce it before the table starts. Better than a heading placed above, because it is part of the table. |
| `<thead> <tbody> <tfoot>` | Group the rows into a header, a body and a footer. The groups help styling and help assistive tools understand the table. Browsers add a tbody for you if you leave it out, but write it anyway. |
| `<tr>` | A table row. |
| `<th scope="col">` | A header cell for a column. scope="col" says the cells below it are described by it. |
| `<th scope="row">` | A header cell for a row: the time down the side. scope="row" says the cells to its right belong to it. Header cells are how a screen reader knows what each data cell means. |
| `<td>` | A data cell. |
| `colspan="2"` | The cell stretches across two columns. The row then has fewer td elements, since the one cell covers two. |
| `rowspan="2"` | The cell stretches down two rows. The row below leaves that column out. |
| `border-collapse: collapse` | Merges the borders of neighbouring cells into one line, so the table is not drawn with double lines. |
| `tbody tr:nth-child(even)` | Selects every second body row. Striping helps readers follow a row across a wide table. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 1, 3 and 5 have solutions. Try them first.

## Next

Next: Phase 6, Structure and layout, starts in batch 2. [10 Block vs Inline Lab](../../06-structure-and-layout/10-block-vs-inline-lab/README.md) is the first project.
