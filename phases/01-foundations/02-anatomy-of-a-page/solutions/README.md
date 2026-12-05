# Solutions · Project 02 · Anatomy of a Page

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 1: A second abbreviation

File: [`ex01.html`](ex01.html)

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
  <p>Another one: <abbr title="Uniform Resource Locator">URL</abbr> names the address of a page.</p>
  <p class="note" id="note-1">Two attributes you will use all the time: <code>id</code>, which must be unique on the page, and <code>class</code>, which can repeat.</p>

  <hr>
  <p>The tree for this page: html, then head (meta, title) and body (headings, paragraphs, hr).</p>
</body>
</html>
```

## Exercise 3: A new id on the third h2

File: [`ex03.html`](ex03.html)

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

  <h2 id="attributes-2">Attributes</h2>
  <p title="Hover over me to see the title attribute">An attribute sits inside the opening tag and adds information. This paragraph has a <abbr title="HyperText Markup Language">HTML</abbr> abbreviation with its own title.</p>
  <p class="note" id="note-1">Two attributes you will use all the time: <code>id</code>, which must be unique on the page, and <code>class</code>, which can repeat.</p>

  <hr>
  <p>The tree for this page: html, then head (meta, title) and body (headings, paragraphs, hr).</p>
</body>
</html>
```

## Exercise 4: Three levels of nesting

File: [`ex04.html`](ex04.html)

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

  <p>This paragraph nests <em>an em element that holds <strong>a strong element</strong></em> three levels deep.</p>

  <hr>
  <p>The tree for this page: html, then head (meta, title) and body (headings, paragraphs, hr).</p>
</body>
</html>
```

