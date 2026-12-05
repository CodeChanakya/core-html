# Solutions · Project 19 · Survey Design

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 1: A fourth topic

File: [`ex01.html`](ex01.html) and [`ex01.css`](ex01.css)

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
    <form action="../pages/echo.html" method="get">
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
          <label><input type="checkbox" name="topics" id="topic-layout" value="layout"> Layout</label>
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

Styles:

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

## Exercise 3: A required question

File: [`ex03.html`](ex03.html) and [`ex03.css`](ex03.css)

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
    <form action="../pages/echo.html" method="get">
      <fieldset>
        <legend>How satisfied are you with the course so far?</legend>
        <div class="choices">
          <label><input type="radio" name="satisfaction" id="sat-1" value="1" required> 1 Not at all</label>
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

Styles:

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

## Exercise 4: A preselected option

File: [`ex04.html`](ex04.html) and [`ex04.css`](ex04.css)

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
    <form action="../pages/echo.html" method="get">
      <fieldset>
        <legend>How satisfied are you with the course so far?</legend>
        <div class="choices">
          <label><input type="radio" name="satisfaction" id="sat-1" value="1"> 1 Not at all</label>
          <label><input type="radio" name="satisfaction" id="sat-2" value="2"> 2</label>
          <label><input type="radio" name="satisfaction" id="sat-3" value="3" checked> 3</label>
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

Styles:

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

