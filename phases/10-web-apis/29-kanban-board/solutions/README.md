# Solutions · Project 29 · Kanban Board

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 2: A fifth card

File: [`ex02.html`](ex02.html) and [`ex02.css`](ex02.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kanban Board</title>
  <link rel="stylesheet" href="style.css">
  <script src="../board.js" defer></script>
</head>
<body>
  <header>
    <h1>Kanban Board</h1>
  </header>
  <main>
    <p>Drag a card to another column, or use the arrow buttons on it.</p>
    <div class="board">
    <section class="col" aria-labelledby="h-todo">
      <h2 id="h-todo">To do <span class="count">2</span></h2>
      <ul class="cards" id="todo">
        <li class="card" id="c1" draggable="true">
          <span class="title">Write the intro</span>
          <span class="moves">
            <button type="button" data-dir="-1" aria-label="Move Write the intro left">&larr;</button>
            <button type="button" data-dir="1" aria-label="Move Write the intro right">&rarr;</button>
          </span>
        </li>
        <li class="card" id="c5" draggable="true">
          <span class="title">Test on a phone</span>
          <span class="moves">
            <button type="button" data-dir="-1" aria-label="Move Test on a phone left">&larr;</button>
            <button type="button" data-dir="1" aria-label="Move Test on a phone right">&rarr;</button>
          </span>
        </li>
        <li class="card" id="c2" draggable="true">
          <span class="title">Add a footer</span>
          <span class="moves">
            <button type="button" data-dir="-1" aria-label="Move Add a footer left">&larr;</button>
            <button type="button" data-dir="1" aria-label="Move Add a footer right">&rarr;</button>
          </span>
        </li>
      </ul>
    </section>
    <section class="col" aria-labelledby="h-doing">
      <h2 id="h-doing">Doing <span class="count">1</span></h2>
      <ul class="cards" id="doing">
        <li class="card" id="c3" draggable="true">
          <span class="title">Style the page</span>
          <span class="moves">
            <button type="button" data-dir="-1" aria-label="Move Style the page left">&larr;</button>
            <button type="button" data-dir="1" aria-label="Move Style the page right">&rarr;</button>
          </span>
        </li>
      </ul>
    </section>
    <section class="col" aria-labelledby="h-done">
      <h2 id="h-done">Done <span class="count">1</span></h2>
      <ul class="cards" id="done">
        <li class="card" id="c4" draggable="true">
          <span class="title">Pick a title</span>
          <span class="moves">
            <button type="button" data-dir="-1" aria-label="Move Pick a title left">&larr;</button>
            <button type="button" data-dir="1" aria-label="Move Pick a title right">&rarr;</button>
          </span>
        </li>
      </ul>
    </section>
    </div>
    <p id="live" role="status">Nothing moved yet.</p>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #37474f; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 56rem; margin: 0 auto; padding: 1rem; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

.board { display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 1rem; }
.col { background-color: #eceff1; border-radius: 10px; padding: 0.75rem; }
.col h2 { margin: 0 0 0.5rem; font-size: 1.1rem; display: flex; align-items: center; gap: 0.5rem; }
.count { background-color: #37474f; color: #ffffff; border-radius: 999px; padding: 0 0.6rem; font-size: 0.9rem; }

.cards { list-style: none; margin: 0; padding: 0.25rem; min-height: 5rem; border: 2px dashed transparent; border-radius: 8px; display: grid; gap: 0.5rem; align-content: start; }
.cards.over { border-color: #37474f; background-color: #dde4e8; }
.card { display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; padding: 0.6rem 0.75rem; background-color: #ffffff; border: 1px solid #b0bec5; border-radius: 8px; cursor: grab; }
.card.dragging { opacity: 0.4; }
.moves { display: flex; gap: 0.25rem; }
.moves button { font: inherit; min-width: 2.25rem; padding: 0.2rem 0.4rem; background-color: #ffffff; color: #1a1a1a; border: 2px solid #37474f; border-radius: 6px; cursor: pointer; }
.moves button:disabled { border-color: #c4ccd4; color: #6b7681; cursor: not-allowed; }
```

## Exercise 3: Warmer columns

File: [`ex03.html`](ex03.html) and [`ex03.css`](ex03.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kanban Board</title>
  <link rel="stylesheet" href="style.css">
  <script src="../board.js" defer></script>
</head>
<body>
  <header>
    <h1>Kanban Board</h1>
  </header>
  <main>
    <p>Drag a card to another column, or use the arrow buttons on it.</p>
    <div class="board">
    <section class="col" aria-labelledby="h-todo">
      <h2 id="h-todo">To do <span class="count">2</span></h2>
      <ul class="cards" id="todo">
        <li class="card" id="c1" draggable="true">
          <span class="title">Write the intro</span>
          <span class="moves">
            <button type="button" data-dir="-1" aria-label="Move Write the intro left">&larr;</button>
            <button type="button" data-dir="1" aria-label="Move Write the intro right">&rarr;</button>
          </span>
        </li>
        <li class="card" id="c2" draggable="true">
          <span class="title">Add a footer</span>
          <span class="moves">
            <button type="button" data-dir="-1" aria-label="Move Add a footer left">&larr;</button>
            <button type="button" data-dir="1" aria-label="Move Add a footer right">&rarr;</button>
          </span>
        </li>
      </ul>
    </section>
    <section class="col" aria-labelledby="h-doing">
      <h2 id="h-doing">Doing <span class="count">1</span></h2>
      <ul class="cards" id="doing">
        <li class="card" id="c3" draggable="true">
          <span class="title">Style the page</span>
          <span class="moves">
            <button type="button" data-dir="-1" aria-label="Move Style the page left">&larr;</button>
            <button type="button" data-dir="1" aria-label="Move Style the page right">&rarr;</button>
          </span>
        </li>
      </ul>
    </section>
    <section class="col" aria-labelledby="h-done">
      <h2 id="h-done">Done <span class="count">1</span></h2>
      <ul class="cards" id="done">
        <li class="card" id="c4" draggable="true">
          <span class="title">Pick a title</span>
          <span class="moves">
            <button type="button" data-dir="-1" aria-label="Move Pick a title left">&larr;</button>
            <button type="button" data-dir="1" aria-label="Move Pick a title right">&rarr;</button>
          </span>
        </li>
      </ul>
    </section>
    </div>
    <p id="live" role="status">Nothing moved yet.</p>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #37474f; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 56rem; margin: 0 auto; padding: 1rem; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

.board { display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 1rem; }
.col { background-color: #fff3e0; border-radius: 10px; padding: 0.75rem; }
.col h2 { margin: 0 0 0.5rem; font-size: 1.1rem; display: flex; align-items: center; gap: 0.5rem; }
.count { background-color: #37474f; color: #ffffff; border-radius: 999px; padding: 0 0.6rem; font-size: 0.9rem; }

.cards { list-style: none; margin: 0; padding: 0.25rem; min-height: 5rem; border: 2px dashed transparent; border-radius: 8px; display: grid; gap: 0.5rem; align-content: start; }
.cards.over { border-color: #37474f; background-color: #dde4e8; }
.card { display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; padding: 0.6rem 0.75rem; background-color: #ffffff; border: 1px solid #b0bec5; border-radius: 8px; cursor: grab; }
.card.dragging { opacity: 0.4; }
.moves { display: flex; gap: 0.25rem; }
.moves button { font: inherit; min-width: 2.25rem; padding: 0.2rem 0.4rem; background-color: #ffffff; color: #1a1a1a; border: 2px solid #37474f; border-radius: 6px; cursor: pointer; }
.moves button:disabled { border-color: #c4ccd4; color: #6b7681; cursor: not-allowed; }
```

## Exercise 4: A Review column

File: [`ex04.html`](ex04.html) and [`ex04.css`](ex04.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kanban Board</title>
  <link rel="stylesheet" href="style.css">
  <script src="../board.js" defer></script>
</head>
<body>
  <header>
    <h1>Kanban Board</h1>
  </header>
  <main>
    <p>Drag a card to another column, or use the arrow buttons on it.</p>
    <div class="board">
    <section class="col" aria-labelledby="h-todo">
      <h2 id="h-todo">To do <span class="count">2</span></h2>
      <ul class="cards" id="todo">
        <li class="card" id="c1" draggable="true">
          <span class="title">Write the intro</span>
          <span class="moves">
            <button type="button" data-dir="-1" aria-label="Move Write the intro left">&larr;</button>
            <button type="button" data-dir="1" aria-label="Move Write the intro right">&rarr;</button>
          </span>
        </li>
        <li class="card" id="c2" draggable="true">
          <span class="title">Add a footer</span>
          <span class="moves">
            <button type="button" data-dir="-1" aria-label="Move Add a footer left">&larr;</button>
            <button type="button" data-dir="1" aria-label="Move Add a footer right">&rarr;</button>
          </span>
        </li>
      </ul>
    </section>
    <section class="col" aria-labelledby="h-doing">
      <h2 id="h-doing">Doing <span class="count">1</span></h2>
      <ul class="cards" id="doing">
        <li class="card" id="c3" draggable="true">
          <span class="title">Style the page</span>
          <span class="moves">
            <button type="button" data-dir="-1" aria-label="Move Style the page left">&larr;</button>
            <button type="button" data-dir="1" aria-label="Move Style the page right">&rarr;</button>
          </span>
        </li>
      </ul>
    </section>
    <section class="col" aria-labelledby="h-review">
      <h2 id="h-review">Review <span class="count">0</span></h2>
      <ul class="cards" id="review">

      </ul>
    </section>
    <section class="col" aria-labelledby="h-done">
      <h2 id="h-done">Done <span class="count">1</span></h2>
      <ul class="cards" id="done">
        <li class="card" id="c4" draggable="true">
          <span class="title">Pick a title</span>
          <span class="moves">
            <button type="button" data-dir="-1" aria-label="Move Pick a title left">&larr;</button>
            <button type="button" data-dir="1" aria-label="Move Pick a title right">&rarr;</button>
          </span>
        </li>
      </ul>
    </section>
    </div>
    <p id="live" role="status">Nothing moved yet.</p>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #37474f; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 56rem; margin: 0 auto; padding: 1rem; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

.board { display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 1rem; }
.col { background-color: #eceff1; border-radius: 10px; padding: 0.75rem; }
.col h2 { margin: 0 0 0.5rem; font-size: 1.1rem; display: flex; align-items: center; gap: 0.5rem; }
.count { background-color: #37474f; color: #ffffff; border-radius: 999px; padding: 0 0.6rem; font-size: 0.9rem; }

.cards { list-style: none; margin: 0; padding: 0.25rem; min-height: 5rem; border: 2px dashed transparent; border-radius: 8px; display: grid; gap: 0.5rem; align-content: start; }
.cards.over { border-color: #37474f; background-color: #dde4e8; }
.card { display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; padding: 0.6rem 0.75rem; background-color: #ffffff; border: 1px solid #b0bec5; border-radius: 8px; cursor: grab; }
.card.dragging { opacity: 0.4; }
.moves { display: flex; gap: 0.25rem; }
.moves button { font: inherit; min-width: 2.25rem; padding: 0.2rem 0.4rem; background-color: #ffffff; color: #1a1a1a; border: 2px solid #37474f; border-radius: 6px; cursor: pointer; }
.moves button:disabled { border-color: #c4ccd4; color: #6b7681; cursor: not-allowed; }
```

