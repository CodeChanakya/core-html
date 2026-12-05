# Solutions · Project 11 · Button Kit

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 1: A Save button

File: [`ex01.html`](ex01.html) and [`ex01.css`](ex01.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Button Kit</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Button Kit</h1>
  <p>Buttons do things; links go places. Tab through this page and watch the focus ring move.</p>

  <h2>Variants</h2>
  <p class="row">
    <button type="button" class="btn primary">Primary</button>
    <button type="button" class="btn secondary">Secondary</button>
    <button type="button" class="btn danger">Delete</button>
    <button type="button" class="btn primary">Save</button>
    <button type="button" class="btn primary" disabled>Disabled</button>
  </p>

  <h2>A link that looks like a button</h2>
  <p><a class="btn primary" href="#top">Go to the top</a></p>

  <h2>Buttons that need a name</h2>
  <p class="row">
    <button type="button" class="btn secondary icon" aria-label="Close">&times;</button>
    <button type="button" class="btn secondary" aria-pressed="false">Mute</button>
    <button type="reset" class="btn secondary">Reset</button>
  </p>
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
.row { display: flex; gap: 0.75rem; flex-wrap: wrap; align-items: center; }

/* One class for every button-shaped control, whether it is a button or a link. */
.btn {
  display: inline-block;
  font: inherit;
  font-weight: 600;
  padding: 0.6rem 1.1rem;
  border: 2px solid transparent;
  border-radius: 8px;
  text-decoration: none;
  cursor: pointer;
}

.primary { background-color: #0b5cad; color: #ffffff; }
.secondary { background-color: #ffffff; color: #0b3d5c; border-color: #0b3d5c; }
.danger { background-color: #b3261e; color: #ffffff; }
.icon { width: 2.75rem; padding: 0.6rem 0; }

/* States: hover for the mouse, focus-visible for the keyboard, active while pressed. */
.btn:hover { filter: brightness(1.12); }
.btn:active { transform: translateY(1px); }
.btn:focus-visible {
  outline: 3px solid #f5a300;
  outline-offset: 2px;
}

/* A disabled button cannot be clicked or focused. */
.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

## Exercise 2: A darker danger hover

File: [`ex02.html`](ex02.html) and [`ex02.css`](ex02.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Button Kit</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Button Kit</h1>
  <p>Buttons do things; links go places. Tab through this page and watch the focus ring move.</p>

  <h2>Variants</h2>
  <p class="row">
    <button type="button" class="btn primary">Primary</button>
    <button type="button" class="btn secondary">Secondary</button>
    <button type="button" class="btn danger">Delete</button>
    <button type="button" class="btn primary" disabled>Disabled</button>
  </p>

  <h2>A link that looks like a button</h2>
  <p><a class="btn primary" href="#top">Go to the top</a></p>

  <h2>Buttons that need a name</h2>
  <p class="row">
    <button type="button" class="btn secondary icon" aria-label="Close">&times;</button>
    <button type="button" class="btn secondary" aria-pressed="false">Mute</button>
    <button type="reset" class="btn secondary">Reset</button>
  </p>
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
.row { display: flex; gap: 0.75rem; flex-wrap: wrap; align-items: center; }

/* One class for every button-shaped control, whether it is a button or a link. */
.btn {
  display: inline-block;
  font: inherit;
  font-weight: 600;
  padding: 0.6rem 1.1rem;
  border: 2px solid transparent;
  border-radius: 8px;
  text-decoration: none;
  cursor: pointer;
}

.primary { background-color: #0b5cad; color: #ffffff; }
.secondary { background-color: #ffffff; color: #0b3d5c; border-color: #0b3d5c; }
.danger { background-color: #b3261e; color: #ffffff; }
.icon { width: 2.75rem; padding: 0.6rem 0; }

/* States: hover for the mouse, focus-visible for the keyboard, active while pressed. */
.btn:hover { filter: brightness(1.12); }
.btn:active { transform: translateY(1px); }
.btn:focus-visible {
  outline: 3px solid #f5a300;
  outline-offset: 2px;
}

/* A disabled button cannot be clicked or focused. */
.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.danger:hover { background-color: #7a1812; filter: none; }
```

## Exercise 4: An accessible plus button

File: [`ex04.html`](ex04.html) and [`ex04.css`](ex04.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Button Kit</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Button Kit</h1>
  <p>Buttons do things; links go places. Tab through this page and watch the focus ring move.</p>

  <h2>Variants</h2>
  <p class="row">
    <button type="button" class="btn primary">Primary</button>
    <button type="button" class="btn secondary">Secondary</button>
    <button type="button" class="btn danger">Delete</button>
    <button type="button" class="btn primary" disabled>Disabled</button>
  </p>

  <h2>A link that looks like a button</h2>
  <p><a class="btn primary" href="#top">Go to the top</a></p>

  <h2>Buttons that need a name</h2>
  <p class="row">
    <button type="button" class="btn secondary icon" aria-label="Close">&times;</button>
    <button type="button" class="btn secondary icon" aria-label="Add">+</button>
    <button type="button" class="btn secondary" aria-pressed="false">Mute</button>
    <button type="reset" class="btn secondary">Reset</button>
  </p>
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
.row { display: flex; gap: 0.75rem; flex-wrap: wrap; align-items: center; }

/* One class for every button-shaped control, whether it is a button or a link. */
.btn {
  display: inline-block;
  font: inherit;
  font-weight: 600;
  padding: 0.6rem 1.1rem;
  border: 2px solid transparent;
  border-radius: 8px;
  text-decoration: none;
  cursor: pointer;
}

.primary { background-color: #0b5cad; color: #ffffff; }
.secondary { background-color: #ffffff; color: #0b3d5c; border-color: #0b3d5c; }
.danger { background-color: #b3261e; color: #ffffff; }
.icon { width: 2.75rem; padding: 0.6rem 0; }

/* States: hover for the mouse, focus-visible for the keyboard, active while pressed. */
.btn:hover { filter: brightness(1.12); }
.btn:active { transform: translateY(1px); }
.btn:focus-visible {
  outline: 3px solid #f5a300;
  outline-offset: 2px;
}

/* A disabled button cannot be clicked or focused. */
.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

