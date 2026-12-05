# Solutions · Project 09 · Timetable and Price Table

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 1: A new 12:30 row

File: [`ex01.html`](ex01.html) and [`ex01.css`](ex01.css)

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
      <tr>
        <th scope="row">12:30</th>
        <td>Lunch</td>
        <td>Lunch</td>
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

Styles:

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

## Exercise 3: An early bird ticket

File: [`ex03.html`](ex03.html) and [`ex03.css`](ex03.css)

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
        <td rowspan="3">Lunch and notes</td>
      </tr>
      <tr>
        <th scope="row">Early bird</th>
        <td>700</td>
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

Styles:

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

## Exercise 5: Right-aligned prices

File: [`ex05.html`](ex05.html) and [`ex05.css`](ex05.css)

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
        <td class="num">500</td>
        <td rowspan="2">Lunch and notes</td>
      </tr>
      <tr>
        <th scope="row">Standard</th>
        <td class="num">900</td>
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

Styles:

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

.num { text-align: right; }
```

