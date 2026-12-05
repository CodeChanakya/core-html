# Solutions · Project 10 · Block vs Inline Lab

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 1: A fourth block and pill

File: [`ex01.html`](ex01.html) and [`ex01.css`](ex01.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Block vs Inline Lab</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Block vs Inline Lab</h1>
  <p>Every element is either a block or inline by default. Blocks stack and fill the width. Inline elements flow along the line of text.</p>

  <h2>Block: one per line</h2>
  <div class="block">Block one</div>
  <div class="block">Block two</div>
  <div class="block">Block three</div>
  <div class="block">Block four</div>

  <h2>Inline: side by side in the text</h2>
  <p>A sentence with <span class="pill">one</span> <span class="pill">two</span> <span class="pill">three</span> <span class="pill">four</span> inline pills that sit on the same line.</p>

  <h2>Inline-block: a line that respects width</h2>
  <p>
    <span class="chip">100 wide</span>
    <span class="chip">100 wide</span>
    <span class="chip">100 wide</span>
  </p>

  <h2>Box model: content, padding, border, margin</h2>
  <div class="box content-box">content-box: 200 + 40 + 10 = 250 wide</div>
  <div class="box border-box">border-box: 200 wide in total</div>

  <h2>Hiding: two ways</h2>
  <p class="gone">display: none takes no space and is gone for everyone.</p>
  <p class="ghost">visibility: hidden keeps its space but cannot be seen.</p>
  <p id="after-hidden">This paragraph follows the two hidden ones.</p>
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

h1, h2 { color: #0b3d5c; }

/* div is a block by default. This rule only adds a look. */
.block {
  background-color: #dbe9f4;
  border: 1px solid #5b8db8;
  padding: 0.5rem 1rem;
  margin-bottom: 0.25rem;
}

/* span is inline by default: width and height would be ignored on it. */
.pill {
  background-color: #ffe9c7;
  border-radius: 999px;
  padding: 0.1rem 0.7rem;
}

/* inline-block: sits in the line like text, but accepts width, height and vertical margin. */
.chip {
  display: inline-block;
  box-sizing: border-box;
  width: 100px;
  padding: 0.5rem 0;
  text-align: center;
  background-color: #d9f0e3;
  border: 1px solid #4c9a6a;
}

/* The box model: width applies to the content unless box-sizing says otherwise. */
.box {
  width: 200px;
  padding: 20px;
  border: 5px solid #333333;
  margin-bottom: 1rem;
  background-color: #f4f4f4;
}
.content-box { box-sizing: content-box; }
.border-box { box-sizing: border-box; }

.gone { display: none; }
.ghost { visibility: hidden; }
```

## Exercise 4: border-box everywhere

File: [`ex04.html`](ex04.html) and [`ex04.css`](ex04.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Block vs Inline Lab</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Block vs Inline Lab</h1>
  <p>Every element is either a block or inline by default. Blocks stack and fill the width. Inline elements flow along the line of text.</p>

  <h2>Block: one per line</h2>
  <div class="block">Block one</div>
  <div class="block">Block two</div>
  <div class="block">Block three</div>

  <h2>Inline: side by side in the text</h2>
  <p>A sentence with <span class="pill">one</span> <span class="pill">two</span> <span class="pill">three</span> inline pills that sit on the same line.</p>

  <h2>Inline-block: a line that respects width</h2>
  <p>
    <span class="chip">100 wide</span>
    <span class="chip">100 wide</span>
    <span class="chip">100 wide</span>
  </p>

  <h2>Box model: content, padding, border, margin</h2>
  <div class="box content-box">content-box: 200 + 40 + 10 = 250 wide</div>
  <div class="box border-box">border-box: 200 wide in total</div>

  <h2>Hiding: two ways</h2>
  <p class="gone">display: none takes no space and is gone for everyone.</p>
  <p class="ghost">visibility: hidden keeps its space but cannot be seen.</p>
  <p id="after-hidden">This paragraph follows the two hidden ones.</p>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }

body {
  font-family: system-ui, sans-serif;
  color: #1a1a1a;
  max-width: 44rem;
  margin: 2rem auto;
  padding: 0 1rem;
  line-height: 1.5;
}

h1, h2 { color: #0b3d5c; }

/* div is a block by default. This rule only adds a look. */
.block {
  background-color: #dbe9f4;
  border: 1px solid #5b8db8;
  padding: 0.5rem 1rem;
  margin-bottom: 0.25rem;
}

/* span is inline by default: width and height would be ignored on it. */
.pill {
  background-color: #ffe9c7;
  border-radius: 999px;
  padding: 0.1rem 0.7rem;
}

/* inline-block: sits in the line like text, but accepts width, height and vertical margin. */
.chip {
  display: inline-block;
  box-sizing: border-box;
  width: 100px;
  padding: 0.5rem 0;
  text-align: center;
  background-color: #d9f0e3;
  border: 1px solid #4c9a6a;
}

/* The box model: width applies to the content unless box-sizing says otherwise. */
.box {
  width: 200px;
  padding: 20px;
  border: 5px solid #333333;
  margin-bottom: 1rem;
  background-color: #f4f4f4;
}
.border-box { box-sizing: border-box; }

.gone { display: none; }
.ghost { visibility: hidden; }
```

## Exercise 5: Blocks in a row

File: [`ex05.html`](ex05.html) and [`ex05.css`](ex05.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Block vs Inline Lab</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Block vs Inline Lab</h1>
  <p>Every element is either a block or inline by default. Blocks stack and fill the width. Inline elements flow along the line of text.</p>

  <h2>Block: one per line</h2>
  <div class="block">Block one</div>
  <div class="block">Block two</div>
  <div class="block">Block three</div>

  <h2>Inline: side by side in the text</h2>
  <p>A sentence with <span class="pill">one</span> <span class="pill">two</span> <span class="pill">three</span> inline pills that sit on the same line.</p>

  <h2>Inline-block: a line that respects width</h2>
  <p>
    <span class="chip">100 wide</span>
    <span class="chip">100 wide</span>
    <span class="chip">100 wide</span>
  </p>

  <h2>Box model: content, padding, border, margin</h2>
  <div class="box content-box">content-box: 200 + 40 + 10 = 250 wide</div>
  <div class="box border-box">border-box: 200 wide in total</div>

  <h2>Hiding: two ways</h2>
  <p class="gone">display: none takes no space and is gone for everyone.</p>
  <p class="ghost">visibility: hidden keeps its space but cannot be seen.</p>
  <p id="after-hidden">This paragraph follows the two hidden ones.</p>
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

h1, h2 { color: #0b3d5c; }

/* div is a block by default. This rule only adds a look. */
.block {
  background-color: #dbe9f4;
  border: 1px solid #5b8db8;
  padding: 0.5rem 1rem;
  margin-bottom: 0.25rem;
}

/* span is inline by default: width and height would be ignored on it. */
.pill {
  background-color: #ffe9c7;
  border-radius: 999px;
  padding: 0.1rem 0.7rem;
}

/* inline-block: sits in the line like text, but accepts width, height and vertical margin. */
.chip {
  display: inline-block;
  box-sizing: border-box;
  width: 100px;
  padding: 0.5rem 0;
  text-align: center;
  background-color: #d9f0e3;
  border: 1px solid #4c9a6a;
}

/* The box model: width applies to the content unless box-sizing says otherwise. */
.box {
  width: 200px;
  padding: 20px;
  border: 5px solid #333333;
  margin-bottom: 1rem;
  background-color: #f4f4f4;
}
.content-box { box-sizing: content-box; }
.border-box { box-sizing: border-box; }

.gone { display: none; }
.ghost { visibility: hidden; }

.block { display: inline-block; }
```

