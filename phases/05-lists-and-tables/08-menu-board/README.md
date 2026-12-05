# 08 · Menu Board

**Phase 05 · Lists and tables** &nbsp;|&nbsp; **Level:** Beginner &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: ul and ol, li, Nested lists, dl, dt, dd, list-style-type &nbsp;|&nbsp; Course material: Topic 21

---

## The problem

Lists are everywhere: menus, steps, search results, navigation. HTML has three kinds of list, and choosing the right one is a question of what the content is: items in no order, items in an order that matters, or terms with their descriptions.

The Menu Board uses all three, with a nested list for sizes, and a short style sheet that changes the markers. By the end you can look at any list on a page and say why it is a ul, an ol or a dl.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-08.svg"><img alt="Flow of Project 08, Menu Board, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-08.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A restaurant menu: drinks listed in no special order, a numbered way to order, and dishes each with a short description. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Browsers expose lists with their item counts to assistive technology. Some remove that role when list-style: none is applied, which is why a list shown without markers sometimes needs role="list". |

<details>
<summary>Text version of the flow</summary>

1. **You group the content by kind** (Input): Items without order, steps with order, and terms with descriptions each get a different list. (`ul, ol, dl`)
2. **Every item is an li** (Work): ul and ol hold only li elements. Anything else goes inside an li. (`li`)
3. **Nested lists live inside an item** (Check): The sizes sit inside the chai item, because they belong to it. (`li > ul`)
4. **CSS changes the markers** (Work): list-style-type swaps discs, circles and numbers without changing what the list means. (`list-style-type`)
5. **Three readable lists** (Result): Bullets, numbers and bold terms with indented descriptions. (`browser window`)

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

**style.css**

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

## What every part does

| Code | What it does |
|---|---|
| `<ul>` | An unordered list: the order of the items does not matter. Browsers draw bullets. |
| `<ol>` | An ordered list: the order matters, such as steps or a ranking. Browsers draw numbers. |
| `<li>` | A list item. It is the only element allowed directly inside ul or ol. Anything else (text, paragraphs, another list) goes inside an li. |
| `<li>Masala chai <ul>...</ul></li>` | A nested list. The inner list sits inside the li it belongs to, not next to it. The sizes are children of the chai item. |
| `<ol reversed>` | Counts down instead of up. The first item is shown as 3. The items are written in the right order for the page, and only the numbers run backwards. start="5" begins at another number. |
| `<dl> <dt> <dd>` | A description list: terms (dt) and their descriptions (dd). Good for glossaries, metadata and menus where each item has a name and a text. |
| `list-style-type: disc` | CSS controls the marker: disc, circle, square, decimal, none and others. The meaning stays the same, only the look changes. |
| `.drinks ul` | A descendant selector: "any ul inside something with class drinks". It is how the nested list gets its own marker. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 1, 2 and 3 have solutions. Try them first.

## Next

Next: [09 Timetable and Price Table](../09-timetable-and-price-table/README.md) moves from lists to tables.
