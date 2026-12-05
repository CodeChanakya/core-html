# Solutions · Project 04 · Dev Notes

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 1: A third shortcut

File: [`ex01.html`](ex01.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Dev Notes</title>
</head>
<body>
  <h1>Dev Notes</h1>
  <p>Short notes to keep next to the editor. Press <kbd>Ctrl</kbd> + <kbd>S</kbd> to save, <kbd>Ctrl</kbd> + <kbd>Z</kbd> to undo, and <kbd>F5</kbd> to reload the page in most browsers.</p>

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

## Exercise 2: A second command

File: [`ex02.html`](ex02.html)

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
git push
git log --oneline</code></pre>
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

## Exercise 3: A tag shown as text

File: [`ex03.html`](ex03.html)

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
  <p id="tagtext">Use &lt;br&gt; to break a line.</p>
  <p id="chars">To show a tag as text, write its brackets as entities: &lt;p&gt; is a paragraph, and &amp; is an ampersand. Arrows and symbols: 5 &rarr; 6, 100&nbsp;MB, &copy; 2026 CodeChanakya.</p>
</body>
</html>
```

