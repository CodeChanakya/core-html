# 34 · Best-Practice Audit

**Phase 11 · Quality and finishing** &nbsp;|&nbsp; **Level:** Advanced &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: DOMParser, Rules as data, Validation, Clean code &nbsp;|&nbsp; Course material: Topic 56

---

## The problem

You have met a lot of rules by now: a doctype, a language, one h1, alt text, labels, unique ids. A rule you have to remember is a rule you will forget on a busy day. A tool that checks it for you does not forget.

This page is a small linter. You paste HTML, it reads it with the browser's own parser, runs twelve rules and shows each as Pass or Fail with the reason. Each rule is one entry in a list, so adding a thirteenth is one entry more.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-34.svg"><img alt="Flow of Project 34, Best-Practice Audit, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-34.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A checklist on a clipboard: the same twelve questions for every page, answered the same way every time, so a tired person does not skip one. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Real linters, such as html-validate, work the same way: parse, run a list of rules, report. The difference is scale: hundreds of rules, exact line and column, configuration, and rules that read the HTML spec. |

<details>
<summary>Text version of the flow</summary>

1. **HTML arrives as text** (Input): Pasted, or loaded from a sample. The page never runs it. (`textarea`)
2. **The browser parses it** (Work): DOMParser builds a document in memory. No scripts run and no images load. (`DOMParser`)
3. **Each rule inspects the document** (Work): A rule is a function that returns a list of problems. (`RULES, check()`)
4. **An empty list is a pass** (Check): Every line says Pass or Fail in words, with the reason beside it. (`Pass, Fail`)
5. **A count and a list** (Result): The summary says how many failed, and every rule is shown with its verdict. (`summary, results`)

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
  <title>Best-Practice Audit</title>
  <link rel="stylesheet" href="style.css">
  <script src="audit.js" defer></script>
</head>
<body>
  <header>
    <h1>Best-Practice Audit</h1>
  </header>
  <main>
    <p>Paste a page of HTML and the audit checks it against twelve rules from this course. It reads the HTML as text and never runs it.</p>

    <p>
      <label for="source">HTML to check</label>
      <textarea id="source" rows="12" spellcheck="false"></textarea>
    </p>
    <p class="row">
      <button type="button" class="btn" id="audit">Audit</button>
      <button type="button" class="btn secondary" id="load-bad">Load a page with problems</button>
      <button type="button" class="btn secondary" id="load-good">Load a clean page</button>
    </p>

    <section aria-labelledby="h-res">
      <h2 id="h-res">Result</h2>
      <p id="summary" role="status" class="big">Nothing checked yet.</p>
      <ol id="results"></ol>
    </section>
  </main>
</body>
</html>
```

**style.css**

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #33691e; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 44rem; margin: 0 auto; padding: 1rem; }
h2 { color: #33691e; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

label { display: block; font-weight: 600; margin-bottom: 0.25rem; }
textarea { width: 100%; font: 0.9rem ui-monospace, Consolas, monospace; padding: 0.5rem 0.6rem; border: 2px solid #4a5560; border-radius: 6px; }
.row { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.btn { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: #33691e; color: #ffffff; border: 2px solid #33691e; border-radius: 8px; cursor: pointer; }
.btn.secondary { background-color: #ffffff; color: #33691e; }
.big { font-size: 1.25rem; font-weight: 600; }

#results { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.35rem; }
#results li { padding: 0.4rem 0.75rem; border-left: 6px solid #c4ccd4; border-radius: 4px; background-color: #f5f7f8; }
#results li[data-result="pass"] { border-left-color: #2e7d32; }
#results li[data-result="fail"] { border-left-color: #b3261e; background-color: #fdf0ef; }
```

## What every part does

| Code | What it does |
|---|---|
| `new DOMParser().parseFromString(text, "text/html")` | Builds a document from a string without showing it, running its scripts or loading its images. It is the safe way to look inside pasted HTML. |
| `doc.doctype` | The doctype node of the parsed page, or null if it has none. |
| `RULES = [ { id, title, check }, ... ]` | Rules as data: a list of objects. The loop that runs them does not change when a rule is added. |
| `check(doc) returns a list` | An empty list means the rule passes. Each text in the list says what is wrong, so the report is specific. |
| `doc.querySelectorAll("img:not([alt])")` | Finds every image with no alt attribute. An empty alt="" is allowed: it marks the image as decoration. |
| `hasLabel()` | A field is labelled if it has aria-label or aria-labelledby, sits inside a label, or has a label whose for matches its id. |
| `heading level check` | Walks the headings in order and flags any that jump more than one level down, such as h1 followed by h4. |
| `A Set of ids` | Remembers which ids have been seen. The second time one appears, it is a duplicate. |
| `dataset.result = "fail"` | Puts data-result on each line so the CSS can colour it. |
| `"Pass:" and "Fail:" in words` | The result is in the text, so it does not depend on colour. The coloured edge only repeats it. |
| `role="status" summary` | The count of failed checks is announced when the audit finishes. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 3 and 4 have solutions. Try them first.

## Next

Next: [35 Encoding Lab](../35-encoding-lab/README.md) looks at the one thing every page assumes and few people understand: how text becomes bytes.
