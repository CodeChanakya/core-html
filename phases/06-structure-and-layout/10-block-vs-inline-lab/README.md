# 10 · Block vs Inline Lab

**Phase 06 · Structure and layout** &nbsp;|&nbsp; **Level:** Beginner &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: Block and inline, div and span, display, The box model, box-sizing &nbsp;|&nbsp; Course material: Topics 24 to 27

---

## The problem

Almost every layout question comes back to one fact: some elements are blocks and some are inline. Blocks start on a new line and stretch across the width. Inline elements sit in the flow of text and take only the room they need.

This lab shows the difference with a page you can inspect, then adds the other half of the picture, the box model: every element is a box made of content, padding, border and margin.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-10.svg"><img alt="Flow of Project 10, Block vs Inline Lab, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-10.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | Bricks and words: blocks are bricks that stack in a wall, inline elements are words that flow along a line. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Layout uses formatting contexts: block formatting and inline formatting. Margin collapsing only happens in block context, and inline-block creates its own block context inside the line. |

<details>
<summary>Text version of the flow</summary>

1. **Each element has a default display** (Input): div, p and headings are blocks. span, a, em and strong are inline. (`display`)
2. **Blocks stack and fill the width** (Work): Each block starts on a new line, so they pile up down the page. (`.block`)
3. **Inline elements flow in the text** (Work): Pills sit on the same line, and width or height on them has no effect. (`.pill`)
4. **inline-block mixes the two** (Check): It sits in the line yet accepts a width, so three 100-wide chips stay on one row. (`inline-block`)
5. **The box model sets the size** (Result): With content-box the box is 250 wide, with border-box exactly 200. (`box-sizing`)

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

## What every part does

| Code | What it does |
|---|---|
| `<div>` | A generic block container. It has no meaning of its own, so use it when no meaningful element (like a section or a list) fits. |
| `<span>` | A generic inline container. It has no meaning and no look of its own. Use it to style a few words. |
| `display: block` | The default for div, p, h1 and others. The element starts on a new line and fills the available width. |
| `display: inline` | The default for span, a, em and strong. Width and height do not apply, and vertical margins do not push other lines. |
| `display: inline-block` | A mix: it sits in the line like text, yet accepts width, height and margins. The three chips stay on one line. With border-box, each is exactly 100 wide, border included. |
| `display: none` | Removes the element from the layout and from the accessibility tree. Nothing is drawn and no space is kept. |
| `visibility: hidden` | Keeps the space but hides the element. The paragraph below it does not move up. |
| `padding / border / margin` | Padding is space inside the border, border is the line, margin is space outside it. Margins between neighbouring blocks can merge into one. |
| `box-sizing: content-box` | The default: width is the content only. 200 + 20 + 20 padding + 5 + 5 border = 250 wide on the page. |
| `box-sizing: border-box` | Width includes padding and border. The box is exactly 200 wide, which is much easier to plan with. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 1, 4 and 5 have solutions. Try them first.

## Next

Next: [11 Button Kit](../11-button-kit/README.md) builds buttons and their states.
