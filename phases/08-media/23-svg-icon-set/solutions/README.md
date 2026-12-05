# Solutions · Project 23 · SVG Icon Set

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 1: One color for the grid

File: [`ex01.html`](ex01.html) and [`ex01.css`](ex01.css)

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

Styles:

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
.grid li { display: flex; flex-direction: column; align-items: center; gap: 0.25rem; padding: 0.75rem; border: 1px solid #c4ccd4; border-radius: 8px; color: #0e5a4a; }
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

## Exercise 3: A ninth icon

File: [`ex03.html`](ex03.html) and [`ex03.css`](ex03.css)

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
    <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5 V19 M5 12 H19"/></symbol>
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
      <li><svg class="icon" aria-hidden="true"><use href="#i-plus"></use></svg><span>Plus</span></li>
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

Styles:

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

## Exercise 4: A medium size

File: [`ex04.html`](ex04.html) and [`ex04.css`](ex04.css)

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
        <svg class="icon medium" aria-hidden="true"><use href="#i-mail"></use></svg>
        <svg class="icon large" aria-hidden="true"><use href="#i-mail"></use></svg>
        <svg class="icon large accent" aria-hidden="true"><use href="#i-mail"></use></svg>
      </p>
    </section>
  </main>
</body>
</html>
```

Styles:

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
.icon.medium { width: 32px; height: 32px; }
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

