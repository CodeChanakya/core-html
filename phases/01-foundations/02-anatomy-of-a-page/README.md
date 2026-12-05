# 02 · Anatomy of a Page

**Phase 01 · Foundations** &nbsp;|&nbsp; **Level:** Beginner &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: Elements and nesting, Attributes, Void elements, Comments &nbsp;|&nbsp; Course material: Topics 4 to 6

---

## The problem

Project 1 gave you a page that works. This one takes it apart. You will learn the names of the pieces: element, tag, attribute, content, and the tree they form.

The page describes itself, so you can open it, read the text, and then look at the same words in the source. Once you can name the parts, error messages and documentation start to make sense.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-02.svg"><img alt="Flow of Project 02, Anatomy of a Page, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-02.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A family tree: one trunk, two big branches, and every smaller piece hangs from one parent. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | What you see in developer tools is the DOM, built from the source by the parser. They can differ: the parser adds missing elements, and scripts can change the tree. |

<details>
<summary>Text version of the flow</summary>

1. **You write tags and attributes** (Input): Opening tags carry attributes such as id and title. Closing tags end the element. (`index.html`)
2. **The parser builds a tree** (Work): The browser turns the text into a tree of elements, each with its children and its attributes. (`html > head, body`)
3. **Nesting must be tidy** (Check): An element must close inside the element that opened it. Crossed tags are repaired by guesswork. (`strong > em`)
4. **ids must be unique** (Store): Links, styles and scripts find an element by its id, so each id should appear once. (`id="top"`)
5. **The tree is drawn** (Result): Headings, paragraphs and a line, with tooltips from the title attributes. (`browser window`)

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
  <title>Anatomy of a Page</title>
</head>
<body>
  <!-- A comment: the browser reads it and shows nothing. -->
  <h1 id="top">Anatomy of a Page</h1>
  <p>Every page is a tree. The <code>html</code> element is the trunk, <code>head</code> and <code>body</code> are the two big branches, and everything else grows from them.</p>

  <h2 id="elements">Elements</h2>
  <p>An element is an opening tag, some content and a closing tag. Some elements hold nothing and have no closing tag, like the line break<br>you can see here.</p>
  <p>Elements nest. This paragraph contains a <strong>strong element, which contains an <em>em element</em></strong>, and they close in the reverse order they opened.</p>

  <h2 id="attributes">Attributes</h2>
  <p title="Hover over me to see the title attribute">An attribute sits inside the opening tag and adds information. This paragraph has a <abbr title="HyperText Markup Language">HTML</abbr> abbreviation with its own title.</p>
  <p class="note" id="note-1">Two attributes you will use all the time: <code>id</code>, which must be unique on the page, and <code>class</code>, which can repeat.</p>

  <hr>
  <p>The tree for this page: html, then head (meta, title) and body (headings, paragraphs, hr).</p>
</body>
</html>
```

## What every part does

| Code | What it does |
|---|---|
| `<!-- ... -->` | A comment. The browser skips it. Use comments to leave notes for the next person who edits the file. |
| `<h1 id="top">` | An opening tag with one attribute. The name is id and the value is "top". Values go in quotes. An id must be unique, because other things (links, styles, scripts) use it to find one element. |
| `<p>...<code>html</code>...</p>` | An element inside another element: the code element is a child of the paragraph. Nesting is how the tree grows. |
| `<br>` | A void element: it has no content and no closing tag. A line break, hr and img (later) work the same way. Do not write a slash before the closing bracket. |
| `<strong>... <em>...</em></strong>` | Elements must close in the reverse order they opened: the inner one first. Crossing them (strong, em, closing strong, closing em) is a mistake that browsers repair differently from what you meant. |
| `title="..."` | A global attribute: any element can have it. Browsers show it as a tooltip, and some assistive tools read it. Do not rely on it for important information. |
| `<abbr title="HyperText Markup Language">` | An abbreviation with its long form in the title attribute. |
| `class="note"` | A class names a group of elements. Many elements can share one class. Styling later will use it. |
| `<hr>` | A thematic break between two topics. It draws a line by default. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 1, 3 and 4 have solutions. Try them first.

## Next

Next: [03 Recipe Card](../../02-text/03-recipe-card/README.md) starts Phase 2, where you use headings, paragraphs and emphasis to give a page real content.
