# Solutions · Project 15 · Semantic Blog Page

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 1: A third section

File: [`ex01.html`](ex01.html) and [`ex01.css`](ex01.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Why Lists Matter | The Plain Page</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <a class="skip" href="#content">Skip to the article</a>
  <header class="site-header">
    <p class="site-name">The Plain Page</p>
    <nav aria-label="Main">
      <a href="#content">Article</a>
      <a href="#comments">Comments</a>
      <a href="#about">About</a>
    </nav>
  </header>

  <main id="content">
    <article>
      <header>
        <h1>Why Lists Matter</h1>
        <p>By <a href="#about">Asha Rao</a> on <time datetime="2026-03-14">14 March 2026</time></p>
      </header>

      <p>A good list does one thing: it tells the reader how many things there are before they start. A screen reader says "list, three items", and a skimming eye sees the shape at once.</p>

      <section>
        <h2>Use the right kind</h2>
        <p>Unordered for things with no order. Ordered for steps. Description lists for terms and their meanings.</p>
      </section>

      <section>
        <h2>Keep items short</h2>
        <p>If an item needs three sentences it is probably a paragraph with a heading above it.</p>
      </section>

      <section>
        <h2>Test with a keyboard</h2>
        <p>Tab through your lists. If you can reach every link, so can everyone else.</p>
      </section>

      <footer>
        <p>Filed under <a href="#about">HTML basics</a>.</p>
      </footer>
    </article>

    <aside aria-labelledby="related">
      <h2 id="related">Related</h2>
      <p>Tables are for data with rows and columns, and not for layout.</p>
    </aside>

    <section id="comments" aria-labelledby="comments-title">
      <h2 id="comments-title">Comments</h2>
      <article class="comment">
        <h3>Ravi</h3>
        <p>Nested lists were the part I always got wrong.</p>
      </article>
    </section>
  </main>

  <footer class="site-footer">
    <nav aria-label="Footer">
      <a href="#top">Back to top</a>
    </nav>
    <address id="about">The Plain Page is written by Asha Rao. Write to <a href="mailto:hello@example.com">hello@example.com</a>.</address>
  </footer>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: system-ui, sans-serif;
  color: #1a1a1a;
  line-height: 1.6;
}

/* A skip link: hidden until it gets keyboard focus. */
.skip {
  position: absolute;
  left: 0.5rem;
  top: -4rem;
  padding: 0.5rem 1rem;
  background-color: #ffffff;
  color: #123524;
  border: 2px solid #123524;
}
.skip:focus { top: 0.5rem; }

.site-header, .site-footer {
  padding: 1rem;
  background-color: #123524;
  color: #ffffff;
}
.site-header { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; }
.site-name { margin: 0; font-weight: 800; }
.site-header a, .site-footer a { color: #ffffff; margin-right: 1rem; }

main {
  max-width: 44rem;
  margin: 0 auto;
  padding: 1rem;
}
h1, h2 { color: #123524; }

aside {
  padding: 0 1rem;
  background-color: #f0e6d2;
  border-left: 4px solid #b59a5b;
}
.comment { padding: 0 1rem; background-color: #e8f3ec; border-radius: 8px; }
address { font-style: normal; margin-top: 1rem; }
```

## Exercise 2: A new date

File: [`ex02.html`](ex02.html) and [`ex02.css`](ex02.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Why Lists Matter | The Plain Page</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <a class="skip" href="#content">Skip to the article</a>
  <header class="site-header">
    <p class="site-name">The Plain Page</p>
    <nav aria-label="Main">
      <a href="#content">Article</a>
      <a href="#comments">Comments</a>
      <a href="#about">About</a>
    </nav>
  </header>

  <main id="content">
    <article>
      <header>
        <h1>Why Lists Matter</h1>
        <p>By <a href="#about">Asha Rao</a> on <time datetime="2026-12-04">4 December 2026</time></p>
      </header>

      <p>A good list does one thing: it tells the reader how many things there are before they start. A screen reader says "list, three items", and a skimming eye sees the shape at once.</p>

      <section>
        <h2>Use the right kind</h2>
        <p>Unordered for things with no order. Ordered for steps. Description lists for terms and their meanings.</p>
      </section>

      <section>
        <h2>Keep items short</h2>
        <p>If an item needs three sentences it is probably a paragraph with a heading above it.</p>
      </section>

      <footer>
        <p>Filed under <a href="#about">HTML basics</a>.</p>
      </footer>
    </article>

    <aside aria-labelledby="related">
      <h2 id="related">Related</h2>
      <p>Tables are for data with rows and columns, and not for layout.</p>
    </aside>

    <section id="comments" aria-labelledby="comments-title">
      <h2 id="comments-title">Comments</h2>
      <article class="comment">
        <h3>Ravi</h3>
        <p>Nested lists were the part I always got wrong.</p>
      </article>
    </section>
  </main>

  <footer class="site-footer">
    <nav aria-label="Footer">
      <a href="#top">Back to top</a>
    </nav>
    <address id="about">The Plain Page is written by Asha Rao. Write to <a href="mailto:hello@example.com">hello@example.com</a>.</address>
  </footer>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: system-ui, sans-serif;
  color: #1a1a1a;
  line-height: 1.6;
}

/* A skip link: hidden until it gets keyboard focus. */
.skip {
  position: absolute;
  left: 0.5rem;
  top: -4rem;
  padding: 0.5rem 1rem;
  background-color: #ffffff;
  color: #123524;
  border: 2px solid #123524;
}
.skip:focus { top: 0.5rem; }

.site-header, .site-footer {
  padding: 1rem;
  background-color: #123524;
  color: #ffffff;
}
.site-header { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; }
.site-name { margin: 0; font-weight: 800; }
.site-header a, .site-footer a { color: #ffffff; margin-right: 1rem; }

main {
  max-width: 44rem;
  margin: 0 auto;
  padding: 1rem;
}
h1, h2 { color: #123524; }

aside {
  padding: 0 1rem;
  background-color: #f0e6d2;
  border-left: 4px solid #b59a5b;
}
.comment { padding: 0 1rem; background-color: #e8f3ec; border-radius: 8px; }
address { font-style: normal; margin-top: 1rem; }
```

## Exercise 3: A second comment

File: [`ex03.html`](ex03.html) and [`ex03.css`](ex03.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Why Lists Matter | The Plain Page</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <a class="skip" href="#content">Skip to the article</a>
  <header class="site-header">
    <p class="site-name">The Plain Page</p>
    <nav aria-label="Main">
      <a href="#content">Article</a>
      <a href="#comments">Comments</a>
      <a href="#about">About</a>
    </nav>
  </header>

  <main id="content">
    <article>
      <header>
        <h1>Why Lists Matter</h1>
        <p>By <a href="#about">Asha Rao</a> on <time datetime="2026-03-14">14 March 2026</time></p>
      </header>

      <p>A good list does one thing: it tells the reader how many things there are before they start. A screen reader says "list, three items", and a skimming eye sees the shape at once.</p>

      <section>
        <h2>Use the right kind</h2>
        <p>Unordered for things with no order. Ordered for steps. Description lists for terms and their meanings.</p>
      </section>

      <section>
        <h2>Keep items short</h2>
        <p>If an item needs three sentences it is probably a paragraph with a heading above it.</p>
      </section>

      <footer>
        <p>Filed under <a href="#about">HTML basics</a>.</p>
      </footer>
    </article>

    <aside aria-labelledby="related">
      <h2 id="related">Related</h2>
      <p>Tables are for data with rows and columns, and not for layout.</p>
    </aside>

    <section id="comments" aria-labelledby="comments-title">
      <h2 id="comments-title">Comments</h2>
      <article class="comment">
        <h3>Ravi</h3>
        <p>Nested lists were the part I always got wrong.</p>
      </article>
      <article class="comment">
        <h3>Meera</h3>
        <p>The skip link is a nice touch.</p>
      </article>
    </section>
  </main>

  <footer class="site-footer">
    <nav aria-label="Footer">
      <a href="#top">Back to top</a>
    </nav>
    <address id="about">The Plain Page is written by Asha Rao. Write to <a href="mailto:hello@example.com">hello@example.com</a>.</address>
  </footer>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: system-ui, sans-serif;
  color: #1a1a1a;
  line-height: 1.6;
}

/* A skip link: hidden until it gets keyboard focus. */
.skip {
  position: absolute;
  left: 0.5rem;
  top: -4rem;
  padding: 0.5rem 1rem;
  background-color: #ffffff;
  color: #123524;
  border: 2px solid #123524;
}
.skip:focus { top: 0.5rem; }

.site-header, .site-footer {
  padding: 1rem;
  background-color: #123524;
  color: #ffffff;
}
.site-header { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; }
.site-name { margin: 0; font-weight: 800; }
.site-header a, .site-footer a { color: #ffffff; margin-right: 1rem; }

main {
  max-width: 44rem;
  margin: 0 auto;
  padding: 1rem;
}
h1, h2 { color: #123524; }

aside {
  padding: 0 1rem;
  background-color: #f0e6d2;
  border-left: 4px solid #b59a5b;
}
.comment { padding: 0 1rem; background-color: #e8f3ec; border-radius: 8px; }
address { font-style: normal; margin-top: 1rem; }
```

