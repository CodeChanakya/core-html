# 23 · SVG Icon Set

**Phase 08 · Media and graphics** &nbsp;|&nbsp; **Level:** Intermediate &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: Inline SVG, symbol and use, currentColor, Icon accessibility &nbsp;|&nbsp; Course material: Topic 44

---

## The problem

Icons used to be small picture files, one per size and one per color. SVG draws them from a few lines of text instead: they are sharp at any size, they change color with CSS, and the whole set costs a few hundred bytes.

This page defines eight icons once, in a sprite, and uses them in a grid, in buttons and in a rating. It also settles the part that is easy to forget: an icon beside a word is decoration, an icon on its own needs a name, and an icon that carries meaning needs a label.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-23.svg"><img alt="Flow of Project 23, SVG Icon Set, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-23.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A stamp collection: carve each stamp once, then press it wherever you need it, in any color of ink and any size. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | External sprites (icons.svg#id) are subject to same-origin rules, so inline sprites are the more portable choice. Build tools often inline the sprite into every page, or into a hidden block at the top of the body, exactly as here. |

<details>
<summary>Text version of the flow</summary>

1. **Define each icon once** (Input): A symbol holds the lines and a viewBox that sets its drawing grid. (`symbol, viewBox`)
2. **Use it by reference** (Work): use href="#i-home" draws a copy, wherever it is placed. (`use`)
3. **CSS decides how it looks** (Work): Size from width and height, color from currentColor, outline from fill: none. (`currentColor`)
4. **Give each case the right name** (Check): Beside text: hidden. Alone: aria-label. Meaningful on its own: role="img" with a label. (`aria-hidden, aria-label`)
5. **Sharp at any size** (Result): The same eight definitions render crisply from 16 to 48 pixels and beyond. (`Vector`)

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
  <title>SVG Icon Set</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <!-- The sprite: every icon is defined once here and drawn wherever it is used. -->
  <svg class="sprite" aria-hidden="true">
    <symbol id="i-home" viewBox="0 0 24 24"><path d="M3 11 L12 3 L21 11 M5 10 V21 H19 V10 M10 21 V14 H14 V21"/></symbol>
    <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M16 16 L21 21"/></symbol>
    <symbol id="i-star" viewBox="0 0 24 24"><path d="M12 3 L14.8 9 L21 9.7 L16.3 14 L17.6 20.5 L12 17.2 L6.4 20.5 L7.7 14 L3 9.7 L9.2 9 Z"/></symbol>
    <symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 21 C4 14 3 9 5.5 6.5 C8 4 11 5 12 7.5 C13 5 16 4 18.5 6.5 C21 9 20 14 12 21 Z"/></symbol>
    <symbol id="i-bell" viewBox="0 0 24 24"><path d="M6 17 V11 A6 6 0 0 1 18 11 V17 L20 19 H4 Z M10 21 H14"/></symbol>
    <symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7 L12 13 L21 7"/></symbol>
    <symbol id="i-download" viewBox="0 0 24 24"><path d="M12 4 V15 M7 10 L12 15 L17 10 M4 20 H20"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="M4 12 L10 18 L20 6"/></symbol>
  </svg>

  <header>
    <h1>SVG Icon Set</h1>
  </header>
  <main>
    <section aria-labelledby="h-set">
      <h2 id="h-set">The set</h2>
      <p>Eight icons, drawn once and used many times. They stay sharp at any size and take their color from the text around them.</p>
      <ul class="grid">
      <li><svg class="icon" aria-hidden="true"><use href="#i-home"></use></svg><span>Home</span></li>
      <li><svg class="icon" aria-hidden="true"><use href="#i-search"></use></svg><span>Search</span></li>
      <li><svg class="icon" aria-hidden="true"><use href="#i-star"></use></svg><span>Star</span></li>
      <li><svg class="icon" aria-hidden="true"><use href="#i-heart"></use></svg><span>Heart</span></li>
      <li><svg class="icon" aria-hidden="true"><use href="#i-bell"></use></svg><span>Bell</span></li>
      <li><svg class="icon" aria-hidden="true"><use href="#i-mail"></use></svg><span>Mail</span></li>
      <li><svg class="icon" aria-hidden="true"><use href="#i-download"></use></svg><span>Download</span></li>
      <li><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg><span>Check</span></li>
      </ul>
    </section>

    <section aria-labelledby="h-use">
      <h2 id="h-use">Using them</h2>
      <p>An icon next to a visible word is decoration, so the screen reader skips it.</p>
      <p>
        <a class="btn" href="#h-use"><svg class="icon" aria-hidden="true"><use href="#i-home"></use></svg> Home</a>
        <button type="button" class="btn"><svg class="icon" aria-hidden="true"><use href="#i-download"></use></svg> Download</button>
      </p>
      <p>An icon on its own has no words, so the button needs a name.</p>
      <p>
        <button type="button" class="btn" aria-label="Search"><svg class="icon" aria-hidden="true"><use href="#i-search"></use></svg></button>
        <button type="button" class="btn" aria-label="Notifications"><svg class="icon" aria-hidden="true"><use href="#i-bell"></use></svg></button>
        <button type="button" class="btn" aria-label="Favorite"><svg class="icon" aria-hidden="true"><use href="#i-heart"></use></svg></button>
      </p>
      <p>Icons that carry meaning on their own get a label.</p>
      <p class="rating"><span role="img" aria-label="Rated 4 out of 5"><svg class="icon" aria-hidden="true"><use href="#i-star"></use></svg><svg class="icon" aria-hidden="true"><use href="#i-star"></use></svg><svg class="icon" aria-hidden="true"><use href="#i-star"></use></svg><svg class="icon" aria-hidden="true"><use href="#i-star"></use></svg><svg class="icon dim" aria-hidden="true"><use href="#i-star"></use></svg></span></p>
    </section>

    <section aria-labelledby="h-size">
      <h2 id="h-size">Size and color from CSS</h2>
      <p class="sizes">
        <svg class="icon small" aria-hidden="true"><use href="#i-mail"></use></svg>
        <svg class="icon" aria-hidden="true"><use href="#i-mail"></use></svg>
        <svg class="icon large" aria-hidden="true"><use href="#i-mail"></use></svg>
        <svg class="icon large accent" aria-hidden="true"><use href="#i-mail"></use></svg>
      </p>
    </section>
  </main>
</body>
</html>
```

**style.css**

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #0b4f9c; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 44rem; margin: 0 auto; padding: 1rem; }

/* The sprite takes no space on the page. */
.sprite { position: absolute; width: 0; height: 0; overflow: hidden; }

/* One rule draws every icon: outline only, in the color of the surrounding text. */
.icon {
  width: 24px; height: 24px; vertical-align: middle;
  fill: none; stroke: currentColor; stroke-width: 2;
  stroke-linecap: round; stroke-linejoin: round;
}
.icon.small { width: 16px; height: 16px; }
.icon.large { width: 48px; height: 48px; }
.icon.accent { color: #b3261e; }
.icon.dim { opacity: 0.35; }

.grid { list-style: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(6.5rem, 1fr)); gap: 0.75rem; padding: 0; }
.grid li { display: flex; flex-direction: column; align-items: center; gap: 0.25rem; padding: 0.75rem; border: 1px solid #c4ccd4; border-radius: 8px; color: #0b4f9c; }
.grid span { color: #1a1a1a; font-size: 0.9rem; }

.btn {
  display: inline-flex; align-items: center; gap: 0.4rem;
  font: inherit; font-weight: 600; text-decoration: none; padding: 0.5rem 0.9rem;
  background-color: #0b4f9c; color: #ffffff;
  border: 0; border-radius: 8px; cursor: pointer;
}
.btn:hover { background-color: #083a73; }
.btn:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
.rating { color: #7a4b00; }
.sizes { display: flex; align-items: center; gap: 1rem; color: #0b4f9c; }
```

## What every part does

| Code | What it does |
|---|---|
| `<svg class="sprite" aria-hidden="true">` | A hidden container for the icon definitions. It is hidden from assistive tools and takes no space. |
| `<symbol id="i-home" viewBox="0 0 24 24">` | One reusable icon. The viewBox is the drawing grid: 24 by 24 units, scaled to whatever size you ask for. |
| `<use href="#i-home">` | Draws a copy of the symbol here. The copy follows the CSS of the svg it sits in. |
| `stroke: currentColor` | Draw the lines in the text color of the element. Change the color of the button and the icon changes with it. |
| `fill: none` | Outline icons are only lines. Without this, shapes would be filled black. |
| `width and height in CSS` | An svg with a viewBox scales to fit. One .icon rule sets the default; .small and .large change it. |
| `aria-hidden="true"` | Hides a decorative icon from screen readers. The visible word beside it carries the meaning. |
| `aria-label on a button` | Gives an icon-only button its name. Without it the button is announced as just "button". |
| `role="img" with aria-label` | Makes a group of shapes count as one picture with a text alternative, here the rating. |
| `vertical-align: middle` | Lines the icon up with the middle of neighbouring text. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 1, 3 and 4 have solutions. Try them first.

## Next

Next: Phase 9 starts. [24 Fix the Inaccessible Page](../../09-accessibility/24-fix-the-inaccessible-page/README.md) takes a broken page and repairs it fault by fault.
