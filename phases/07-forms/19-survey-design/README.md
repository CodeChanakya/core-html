# 19 · Survey Design

**Phase 07 · Forms** &nbsp;|&nbsp; **Level:** Intermediate &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: fieldset and legend, Radios, Checkbox groups, optgroup, range, datalist &nbsp;|&nbsp; Course material: Topic 40

---

## The problem

A survey is a form where the design of the question is the whole job. The browser can help in three ways: group the options so they belong to their question, make the choices easy to hit, and offer the right control for the kind of answer.

Radios (pick exactly one) and checkboxes (pick any) are grouped in a fieldset, and the legend is the question. Without that grouping, a screen reader reads "Forms" with no hint what it belongs to. The page also has a menu with groups, a 0 to 10 slider and a text field with suggestions.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-19.svg"><img alt="Flow of Project 19, Survey Design, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-19.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A multiple-choice exam paper: each question is printed once, with its options underneath. Without the question above them, the options mean nothing. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | fieldset exposes a group role, and the legend names it. Screen readers repeat the legend as the reader moves through the options, which is why the question belongs there and not in a paragraph above. |

<details>
<summary>Text version of the flow</summary>

1. **A fieldset groups one question** (Input): The legend states the question, and the controls under it are its answers. (`fieldset, legend`)
2. **Radios share a name** (Work): Only one radio in a group can be chosen. Checkboxes share a name too, and each is sent separately. (`name`)
3. **Pick the control for the answer** (Work): A menu for long lists, a slider for a scale, a datalist for suggestions. (`select, range, datalist`)
4. **Each option is easy to hit** (Check): Wrapping the input in its label turns the whole line into a click target. (`label`)
5. **Answers arrive as name and value pairs** (Result): Checkboxes with one name arrive as repeated keys. (`pages/echo.html`)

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
  <title>Survey Design</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Survey Design</h1>
  </header>
  <main>
    <p>A short survey about this course. Related controls sit in a fieldset with a legend, so the question is read out with every option.</p>
    <form action="pages/echo.html" method="get">
      <fieldset>
        <legend>How satisfied are you with the course so far?</legend>
        <div class="choices">
          <label><input type="radio" name="satisfaction" id="sat-1" value="1"> 1 Not at all</label>
          <label><input type="radio" name="satisfaction" id="sat-2" value="2"> 2</label>
          <label><input type="radio" name="satisfaction" id="sat-3" value="3"> 3</label>
          <label><input type="radio" name="satisfaction" id="sat-4" value="4"> 4</label>
          <label><input type="radio" name="satisfaction" id="sat-5" value="5"> 5 Very</label>
        </div>
      </fieldset>

      <fieldset>
        <legend>Which topics did you use? Pick any.</legend>
        <div class="choices">
          <label><input type="checkbox" name="topics" id="topic-html" value="html"> HTML basics</label>
          <label><input type="checkbox" name="topics" id="topic-forms" value="forms"> Forms</label>
          <label><input type="checkbox" name="topics" id="topic-a11y" value="a11y"> Accessibility</label>
        </div>
      </fieldset>

      <fieldset>
        <legend>More about you</legend>
        <div class="field">
          <label for="role">Your role</label>
          <select id="role" name="role">
            <optgroup label="Building">
              <option value="dev">Developer</option>
              <option value="design">Designer</option>
            </optgroup>
            <optgroup label="Running">
              <option value="ops">Operations</option>
              <option value="support">Support</option>
            </optgroup>
          </select>
        </div>
        <div class="field">
          <label for="rec">How likely are you to recommend it, from 0 to 10?</label>
          <input type="range" id="rec" name="recommend" min="0" max="10" step="1" value="5">
        </div>
        <div class="field">
          <label for="editor">Favourite editor</label>
          <input type="text" id="editor" name="editor" list="editors" autocomplete="off">
          <datalist id="editors">
            <option value="VS Code"></option>
            <option value="Vim"></option>
            <option value="Sublime Text"></option>
          </datalist>
        </div>
        <div class="field">
          <label for="comment">Anything else?</label>
          <textarea id="comment" name="comment" rows="3"></textarea>
        </div>
      </fieldset>
      <button type="submit" class="btn">Send answers</button>
    </form>
  </main>
</body>
</html>
```

**style.css**

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #123524; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 36rem; margin: 0 auto; padding: 1rem; }

fieldset { margin: 0 0 1.25rem; padding: 0.75rem 1rem 1rem; border: 2px solid #8a97a3; border-radius: 10px; }
legend { font-weight: 700; padding: 0 0.5rem; color: #123524; }

.choices { display: flex; flex-direction: column; gap: 0.25rem; }
.choices label { display: flex; gap: 0.5rem; align-items: center; font-weight: 400; }
.field { margin-bottom: 1rem; }
.field label { display: block; font-weight: 600; margin-bottom: 0.25rem; }
select, input[type="text"], textarea {
  width: 100%; font: inherit; padding: 0.55rem 0.7rem;
  border: 2px solid #5f6b76; border-radius: 6px; background-color: #ffffff; color: #1a1a1a;
}
input[type="range"] { width: 100%; }
input:focus-visible, select:focus-visible, textarea:focus-visible, .btn:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
.btn {
  font: inherit; font-weight: 600; padding: 0.65rem 1.25rem;
  background-color: #0b5cad; color: #ffffff; border: 0; border-radius: 8px; cursor: pointer;
}
```

## What every part does

| Code | What it does |
|---|---|
| `<fieldset> and <legend>` | The fieldset groups related controls. The legend is its caption, and it must be the first child. A screen reader reads the legend with each option inside. |
| `type="radio" name="satisfaction"` | Radios that share a name form one group, and only one can be chosen. The value is what is sent for the selected one. |
| `<label><input type="radio"> text</label>` | The label wraps the input, so the whole text is clickable. Targets should be at least 24 pixels tall, and a row of text with padding is easier to hit than a bare circle. |
| `type="checkbox" name="topics"` | Several checkboxes may share a name. Each ticked one is sent as its own name and value pair. |
| `<optgroup label="...">` | Groups options in a menu under a heading. The heading cannot be chosen. |
| `type="range" min max step value` | A slider. It always has a value, so it is not "not answered": the default of 5 is sent even if nobody touched it. Use it only when a middle default is meaningful. |
| `<datalist id="editors"> and list="editors"` | Suggestions for a text field. The person can still type anything else. |
| `A required radio group` | Putting required on any radio in a group makes the whole group required. This survey leaves it off so every question is optional. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 1, 3 and 4 have solutions. Try them first.

## Next

Next: Phase 8 is batch 3. [20 Podcast Page](../../08-media/20-podcast-page/README.md) brings in audio, captions and transcripts.
