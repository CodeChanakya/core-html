# 01 · My First Page

**Phase 01 · Foundations** &nbsp;|&nbsp; **Level:** Beginner &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: What HTML is, How a browser reads it, Tags and text &nbsp;|&nbsp; Course material: Topics 1 to 3

---

## The problem

You want a page that opens in a browser and says something. Nobody has to install anything for that: a web page is a plain text file, and the browser turns the text into what you see.

This is the smallest page that is still correct. It has the frame every HTML page needs, one heading and two paragraphs. Once you can read these twelve lines, you can read the start of any page on the web.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-01.svg"><img alt="Flow of Project 01, My First Page, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-01.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A recipe card for the browser: it reads your text from top to bottom and draws exactly what each tag says. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Browsers do not reject bad HTML. The parsing rules in the HTML standard say how to repair every kind of mistake, so every browser repairs it the same way. |

<details>
<summary>Text version of the flow</summary>

1. **You write a text file** (Input): A file ending in .html holds plain text with tags such as h1 and p written in angle brackets. (`index.html`)
2. **The browser reads the head** (Work): It takes the title for the tab and the character set for decoding, and shows none of it on the page. (`<head>`)
3. **The doctype picks the mode** (Check): The first line makes the browser use modern, standards mode instead of an old compatibility mode. (`<!DOCTYPE html>`)
4. **The browser draws the body** (Work): Headings get big text, paragraphs get space around them and long lines wrap to the window. (`<body>`)
5. **A page you can see** (Result): One heading and two paragraphs, titled My First Page on the tab. (`browser window`)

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
  <title>My First Page</title>
</head>
<body>
  <h1>Hello, web</h1>
  <p>This is my first web page. A browser reads the text in this file and draws what it describes.</p>
  <p>Change any word here, save the file, and reload the tab to see it change.</p>
</body>
</html>
```

## What every part does

| Code | What it does |
|---|---|
| `<!DOCTYPE html>` | Tells the browser this is a modern HTML page. Without it, browsers fall back to an old compatibility mode and lay things out differently. It always goes on the first line. |
| `<html lang="en">` | The root element: everything else lives inside it. The lang attribute names the language of the page, which helps screen readers pick the right voice and helps search engines and translation tools. |
| `<head> ... </head>` | Information about the page that is not shown on the page itself: its title, its character set, links to style sheets. |
| `<meta charset="utf-8">` | Says how the bytes in the file map to characters. UTF-8 covers every language and emoji. Keep it near the top of the head so the browser knows early. |
| `<title>My First Page</title>` | The text on the browser tab, in bookmarks and in search results. It is not drawn inside the page. |
| `<body> ... </body>` | Everything the visitor sees goes here. |
| `<h1>Hello, web</h1>` | A level-1 heading: the main title of the page. Use one per page. |
| `<p>...</p>` | A paragraph. Browsers add space above and below each one, and wrap the text to fit the window. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 1, 3 and 4 have solutions. Try them first.

## Next

Next: [02 Anatomy of a Page](../02-anatomy-of-a-page/README.md) looks at what the browser makes of your file: the tree behind it, and how to read it in developer tools.
