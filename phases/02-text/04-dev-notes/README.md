# 04 · Dev Notes

**Phase 02 · Text and content** &nbsp;|&nbsp; **Level:** Beginner &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: code, pre, kbd, samp, var, blockquote and q, Character entities &nbsp;|&nbsp; Course material: Topics 11 to 13

---

## The problem

Pages that talk about code, commands or someone else's words need elements for exactly those things. This page is a notes sheet for anyone who works with files and a terminal: a developer, a tester, an operations engineer, a student.

It also meets the first real trap in HTML: the characters that mean something to the browser, like the left angle bracket and the ampersand. If you want to show them as text, you write them as entities.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-04.svg"><img alt="Flow of Project 04, Dev Notes, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-04.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A notebook page: commands in a box, quotes set apart, and symbols written with names so they cannot be mistaken for code. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Entities are decoded by the parser before the tree is built. Inside pre and code the rules for spaces differ only in whitespace handling: the text is still ordinary text, and the same entities apply. |

<details>
<summary>Text version of the flow</summary>

1. **You mark what each piece is** (Input): kbd for keys, code for commands, samp for what the computer printed, var for names. (`kbd, code, samp, var`)
2. **pre keeps its layout** (Store): Spaces and new lines inside pre are shown exactly as typed, so multi-line commands stay readable. (`<pre><code>`)
3. **Quotes get their own elements** (Work): blockquote sets a longer quote apart. q is for a short one inside a sentence. (`blockquote, q`)
4. **Entities protect the syntax** (Check): The characters that start a tag or an entity are written as names, so they appear as text. (`&lt; &amp;`)
5. **Notes that read like notes** (Result): Monospace for code, italics for variables, a block for the quote, symbols drawn correctly. (`browser window`)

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
  <title>Dev Notes</title>
</head>
<body>
  <h1>Dev Notes</h1>
  <p>Short notes to keep next to the editor. Press <kbd>Ctrl</kbd> + <kbd>S</kbd> to save, and <kbd>F5</kbd> to reload the page in most browsers.</p>

  <h2>Commands</h2>
  <p>Check what changed with <code>git status</code>. The tool answers with something like <samp>2 files changed</samp>. To save your work, run these in order:</p>
  <pre><code>git add .
git commit -m "Add dev notes"
git push</code></pre>
  <p>In the formula <var>total</var> = <var>price</var> &times; <var>count</var>, each name is a variable.</p>

  <h2>Sayings</h2>
  <blockquote cite="https://en.wikipedia.org/wiki/Donald_Knuth">
    <p>Premature optimization is the root of all evil.</p>
  </blockquote>
  <p>That line is by Donald Knuth. A shorter saying works inline: <q>Be conservative in what you send, be liberal in what you accept.</q> This is known as Postel's law.</p>

  <h2>Special characters</h2>
  <p id="chars">To show a tag as text, write its brackets as entities: &lt;p&gt; is a paragraph, and &amp; is an ampersand. Arrows and symbols: 5 &rarr; 6, 100&nbsp;MB, &copy; 2026 CodeChanakya.</p>
</body>
</html>
```

## What every part does

| Code | What it does |
|---|---|
| `<kbd>Ctrl</kbd>` | Keyboard input: a key the reader presses. |
| `<code>git status</code>` | A short piece of computer code or a command, inline in a sentence. Browsers show it in a monospace font. |
| `<samp>` | Sample output from a program: what the computer printed, not what you typed. |
| `<var>` | A variable name in a formula or in code. Browsers show it in italics. |
| `<pre><code>...</code></pre>` | pre keeps spaces and line breaks exactly as written, so use it for multi-line code. Put code inside it to say what the text is. Note that the first line of the block starts right after the tag, with no leading blank line. |
| `<blockquote cite="...">` | A longer quotation from another source, set apart as a block. The cite attribute holds the address of the source; it is not shown, so also name the author in the text. |
| `<q>` | A short quotation inside a sentence. Browsers add the quotation marks for you, so do not type them. |
| `&lt; &gt; &amp;` | Entities for the three characters the parser treats as syntax. Write them whenever you want to show the character as text. Without them, the browser reads "<p>" as a tag, and nothing shows. |
| `&rarr; &times; &copy;` | Named entities for symbols you cannot easily type. You can also paste the symbol itself, because the file is UTF-8. |
| `&nbsp;` | A non-breaking space. It keeps "100" and "MB" on the same line, and it will not collapse like an ordinary space. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 1, 2 and 3 have solutions. Try them first.

## Next

Next: [05 Link Hub](../../03-links-and-images/05-link-hub/README.md) starts Phase 3 and connects pages with links.
