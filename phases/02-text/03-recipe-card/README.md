# 03 · Recipe Card

**Phase 02 · Text and content** &nbsp;|&nbsp; **Level:** Beginner &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: Headings h1 to h3, Paragraphs, Line breaks, strong, em, mark, small &nbsp;|&nbsp; Course material: Topics 7 to 10

---

## The problem

A recipe is a good first real document: it has a title, sections, steps and a few things that deserve emphasis. You will build one for a cup of tea.

The goal is to choose each element for what the text is, not for how it looks. A heading is a heading because it names a section; strong is for importance, em is for stress, mark is for something to notice. How they look comes later, with styles.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-03.svg"><img alt="Flow of Project 03, Recipe Card, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-03.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A recipe in a cookbook: a title, sections, numbered steps, and a few words in bold or italics where they matter. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Each element has a role in the accessibility tree: headings can be listed and jumped to, and strong and em are conveyed by some screen readers as changes in voice. |

<details>
<summary>Text version of the flow</summary>

1. **You choose a title and sections** (Input): One h1 names the page. h2 headings split it into ingredients, method and notes. (`h1, h2`)
2. **Steps sit under the method** (Work): Each step has an h3 and a paragraph, so the page has a clear outline. (`h3, p`)
3. **Pick elements by meaning** (Check): Importance is strong, stress is em, a thing to notice is mark, fine print is small. (`strong, em, mark`)
4. **Short lines stay together** (Work): The ingredients are one paragraph with line breaks, because they belong together. (`br`)
5. **A readable card** (Result): Browser default styles make headings large, strong bold and em italic, with space between blocks. (`browser window`)

</details>

## Read in this order

| Step | File | What to look for |
|---|---|---|
| 1 | [`index.html`](index.html) | The page. Read it top to bottom; the notes below explain every line. |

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
  <title>Masala Chai | Recipe Card</title>
</head>
<body>
  <h1>Masala Chai</h1>
  <p><em>A spiced milk tea for four cups. Ready in fifteen minutes.</em></p>

  <h2>Ingredients</h2>
  <p>2 cups water<br>
  1 cup whole milk<br>
  4 tsp loose black tea<br>
  4 green cardamom pods, crushed<br>
  1 small piece of fresh ginger, sliced<br>
  Sugar to taste</p>

  <h2>Method</h2>
  <h3>Step 1: Simmer the spices</h3>
  <p>Bring the water to a boil with the cardamom and ginger. Let it bubble gently for <strong>three minutes</strong>.</p>
  <h3>Step 2: Add the tea</h3>
  <p>Stir in the tea leaves and simmer for one more minute, until the water turns dark.</p>
  <h3>Step 3: Add the milk</h3>
  <p>Pour in the milk and heat until it rises to the rim. <mark>Lower the heat as soon as it does, or it will boil over.</mark> Strain into cups and sweeten.</p>

  <hr>

  <h2>Notes</h2>
  <p><strong>Tip:</strong> crush the cardamom with the flat of a knife so the seeds open and release their smell.</p>
  <p><small>Serves 4. Keeps in a flask for two hours.</small></p>
</body>
</html>
```

## What every part does

| Code | What it does |
|---|---|
| `<h1> ... <h3>` | Headings run from h1 (the page title) down to h6. They make an outline: h2 sections sit under the h1, h3 steps sit under an h2. Never skip a level just to get smaller text. Screen reader users jump from heading to heading. |
| `<em>` | Emphasis. Reads with stress in speech ("it is *ready*"). Browsers show it in italics by default. |
| `<strong>` | Strong importance. Browsers show it in bold. Use it for what the reader must not miss. |
| `<mark>` | Highlighted for reference: text that matters in this context, like a search hit or a warning. |
| `<small>` | Side comments and fine print, such as notes, caveats and legal text. It is not just "make it smaller". |
| `<br>` | A line break inside one paragraph. Good for lines that belong together, like ingredients or an address. Do not use br to make space between paragraphs. |
| `<hr>` | A break between two topics, drawn as a line by default. |
| `Blank lines in the file` | The browser collapses runs of spaces and new lines into a single space. Blank lines and indentation in the source are for you, not for the page. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 1, 2 and 3 have solutions. Try them first.

## Next

Next: [04 Dev Notes](../04-dev-notes/README.md) adds quotations, code, preformatted text and special characters.
