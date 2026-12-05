# 29 · Kanban Board

**Phase 10 · Web APIs** &nbsp;|&nbsp; **Level:** Intermediate &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: draggable, Drag events, dataTransfer, Keyboard alternative &nbsp;|&nbsp; Course material: Topic 51

---

## The problem

Drag and drop feels natural with a mouse and does not exist at all for a keyboard, a screen reader or a switch device. A board that can only be dragged shuts those people out of the one thing it is for.

This kanban board has three columns and four cards. You can drag a card to any column, and every card also has arrow buttons that do the same thing, so the board works without a pointer. A live message says what moved.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-29.svg"><img alt="Flow of Project 29, Kanban Board, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-29.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | Moving sticky notes on a wall: you can pick one up and place it, or ask a friend to move it for you, and either way the wall says where it went. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | The HTML drag and drop API is not supported by touch screens in every browser; pointer events or a library are the usual fix for touch. On a board people rely on, add the arrow buttons first and treat dragging as an extra. |

<details>
<summary>Text version of the flow</summary>

1. **A card is picked up** (Input): dragstart records which card it is and how it may move. (`dragstart, dataTransfer`)
2. **A list is hovered** (Work): dragover must call preventDefault to accept the drop, and the list lights up. (`dragover`)
3. **The card is released** (Work): drop appends the card to the list it landed on. (`drop, append`)
4. **The same move works from the buttons** (Check): Arrows call the same move() function. One path, so no mismatch. (`move()`)
5. **Counts, arrows and a message** (Result): refresh() updates the numbers and the disabled arrows, and the live region says what moved. (`refresh(), role="status"`)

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
  <title>Kanban Board</title>
  <link rel="stylesheet" href="style.css">
  <script src="board.js" defer></script>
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

**style.css**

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

## What every part does

| Code | What it does |
|---|---|
| `draggable="true"` | Makes an element draggable. Links and images already are; everything else needs this attribute. |
| `dragstart` | Fires when the drag begins. The script remembers which card it is and calls setData so the browser has something to carry. |
| `dragover and preventDefault()` | Fires continuously over a possible target. Calling preventDefault tells the browser "yes, you may drop here". Without it, drop never fires. |
| `drop` | Fires on the target when the mouse is released. The script moves the card with list.append(card). |
| `dragend` | Fires on the dragged card whatever happens, so it is the place to undo the dragging style. |
| `effectAllowed = "move"` | Shows a move cursor, not a copy cursor. |
| `The arrow buttons` | The keyboard alternative. They call the same move() function, so there is only one place where cards change column. |
| `aria-label on each button` | Each arrow is named for its card, so a screen reader says "Move Add a footer right", not just "right arrow". |
| `disabled at the ends` | The left button on the first column and the right button on the last are switched off, so nothing offers a move that cannot happen. |
| `role="status"` | A live message: "Moved Add a footer to Doing." A drag leaves no other sign for a screen reader user. |
| `list.closest(".col")` | Walks up from the list to its column, so the script finds the heading and the count without using ids. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 2, 3 and 4 have solutions. Try them first.

## Next

Next: [30 Popover Help](../30-popover-help/README.md) shows a help bubble with the popover attribute, and no JavaScript at all.
