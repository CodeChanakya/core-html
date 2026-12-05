# Solutions · Project 08 · Menu Board

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 1: A fourth drink

File: [`ex01.html`](ex01.html) and [`ex01.css`](ex01.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Cafe Menu</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Cafe Menu</h1>
  <p>Hot drinks, small plates and how to order. The same content is a list, a nested list and a description list, because each kind of content has a list that fits it.</p>

  <h2>Hot drinks</h2>
  <ul class="drinks">
    <li>Masala chai
      <ul>
        <li>Small</li>
        <li>Large</li>
      </ul>
    </li>
    <li>Filter coffee</li>
    <li>Hot chocolate</li>
    <li>Green tea</li>
  </ul>

  <h2>Small plates</h2>
  <dl>
    <dt>Samosa</dt>
    <dd>Two pastries filled with spiced potato and peas.</dd>
    <dt>Idli</dt>
    <dd>Steamed rice cakes with sambar and coconut chutney.</dd>
    <dt>Toast</dt>
    <dd>Thick bread, butter and a choice of jam.</dd>
  </dl>

  <h2>How to order</h2>
  <ol>
    <li>Find a table.</li>
    <li>Choose from the menu.</li>
    <li>Order at the counter.</li>
    <li>Wait for your name.</li>
  </ol>

  <h2>Top three this week</h2>
  <ol reversed>
    <li>Masala chai</li>
    <li>Samosa</li>
    <li>Filter coffee</li>
  </ol>
</body>
</html>
```

Styles:

```css
body {
  font-family: system-ui, sans-serif;
  line-height: 1.5;
  color: #1a1a1a;
  max-width: 38rem;
  margin: 2rem auto;
  padding: 0 1rem;
}

h1, h2 { color: #5a2d0c; }

/* ul uses discs, and the nested list inside it switches to circles. */
.drinks { list-style-type: disc; }
.drinks ul { list-style-type: circle; }

/* In a description list, the term is the label and the description is the text. */
dt {
  font-weight: 700;
  margin-top: 0.75rem;
}
dd { margin-left: 1.5rem; }

ol { padding-left: 1.5rem; }
```

## Exercise 2: A fifth step

File: [`ex02.html`](ex02.html) and [`ex02.css`](ex02.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Cafe Menu</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Cafe Menu</h1>
  <p>Hot drinks, small plates and how to order. The same content is a list, a nested list and a description list, because each kind of content has a list that fits it.</p>

  <h2>Hot drinks</h2>
  <ul class="drinks">
    <li>Masala chai
      <ul>
        <li>Small</li>
        <li>Large</li>
      </ul>
    </li>
    <li>Filter coffee</li>
    <li>Hot chocolate</li>
  </ul>

  <h2>Small plates</h2>
  <dl>
    <dt>Samosa</dt>
    <dd>Two pastries filled with spiced potato and peas.</dd>
    <dt>Idli</dt>
    <dd>Steamed rice cakes with sambar and coconut chutney.</dd>
    <dt>Toast</dt>
    <dd>Thick bread, butter and a choice of jam.</dd>
  </dl>

  <h2>How to order</h2>
  <ol>
    <li>Find a table.</li>
    <li>Choose from the menu.</li>
    <li>Order at the counter.</li>
    <li>Wait for your name.</li>
    <li>Enjoy.</li>
  </ol>

  <h2>Top three this week</h2>
  <ol reversed>
    <li>Masala chai</li>
    <li>Samosa</li>
    <li>Filter coffee</li>
  </ol>
</body>
</html>
```

Styles:

```css
body {
  font-family: system-ui, sans-serif;
  line-height: 1.5;
  color: #1a1a1a;
  max-width: 38rem;
  margin: 2rem auto;
  padding: 0 1rem;
}

h1, h2 { color: #5a2d0c; }

/* ul uses discs, and the nested list inside it switches to circles. */
.drinks { list-style-type: disc; }
.drinks ul { list-style-type: circle; }

/* In a description list, the term is the label and the description is the text. */
dt {
  font-weight: 700;
  margin-top: 0.75rem;
}
dd { margin-left: 1.5rem; }

ol { padding-left: 1.5rem; }
```

## Exercise 3: A fourth small plate

File: [`ex03.html`](ex03.html) and [`ex03.css`](ex03.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Cafe Menu</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Cafe Menu</h1>
  <p>Hot drinks, small plates and how to order. The same content is a list, a nested list and a description list, because each kind of content has a list that fits it.</p>

  <h2>Hot drinks</h2>
  <ul class="drinks">
    <li>Masala chai
      <ul>
        <li>Small</li>
        <li>Large</li>
      </ul>
    </li>
    <li>Filter coffee</li>
    <li>Hot chocolate</li>
  </ul>

  <h2>Small plates</h2>
  <dl>
    <dt>Samosa</dt>
    <dd>Two pastries filled with spiced potato and peas.</dd>
    <dt>Idli</dt>
    <dd>Steamed rice cakes with sambar and coconut chutney.</dd>
    <dt>Toast</dt>
    <dd>Thick bread, butter and a choice of jam.</dd>
    <dt>Vada</dt>
    <dd>A crisp lentil doughnut served hot.</dd>
  </dl>

  <h2>How to order</h2>
  <ol>
    <li>Find a table.</li>
    <li>Choose from the menu.</li>
    <li>Order at the counter.</li>
    <li>Wait for your name.</li>
  </ol>

  <h2>Top three this week</h2>
  <ol reversed>
    <li>Masala chai</li>
    <li>Samosa</li>
    <li>Filter coffee</li>
  </ol>
</body>
</html>
```

Styles:

```css
body {
  font-family: system-ui, sans-serif;
  line-height: 1.5;
  color: #1a1a1a;
  max-width: 38rem;
  margin: 2rem auto;
  padding: 0 1rem;
}

h1, h2 { color: #5a2d0c; }

/* ul uses discs, and the nested list inside it switches to circles. */
.drinks { list-style-type: disc; }
.drinks ul { list-style-type: circle; }

/* In a description list, the term is the label and the description is the text. */
dt {
  font-weight: 700;
  margin-top: 0.75rem;
}
dd { margin-left: 1.5rem; }

ol { padding-left: 1.5rem; }
```

