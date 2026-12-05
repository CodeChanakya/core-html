# 15 · Semantic Blog Page

**Phase 06 · Structure and layout** &nbsp;|&nbsp; **Level:** Intermediate &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: header, nav, main, footer, article and section, aside, time and address, Landmarks, Skip link &nbsp;|&nbsp; Course material: Topic 32

---

## The problem

You can build a whole page out of divs and it will look the same as one built with meaningful elements. But the page then says nothing about itself: a screen reader user cannot jump to the main content, a search engine cannot tell the article from the sidebar, and you cannot tell it yourself in six months.

This blog page uses elements that say what each part is. From here on every page has exactly one main region and keeps all its content inside landmarks, which screen readers rely on. The page also has a skip link that appears when the keyboard first reaches it.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-15.svg"><img alt="Flow of Project 15, Semantic Blog Page, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-15.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | The signs in a building: Entrance, Reception, Lift, Exit. Each part of the page announces what it is, so anyone can find their way. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Landmarks map to ARIA roles: header (banner), nav (navigation), main, aside (complementary), footer (contentinfo). header and footer only become banner and contentinfo when they are not inside article or section. |

<details>
<summary>Text version of the flow</summary>

1. **Choose elements by meaning** (Input): header, nav, main, article, aside and footer say what each area is for. (`landmarks`)
2. **One main, labelled navs** (Check): Use a single main region, and give each nav a name when there is more than one. (`main, aria-label`)
3. **Use articles and sections** (Work): The post is an article, and each comment is a smaller article inside the comments section. (`article, section`)
4. **Add a skip link** (Work): The first link jumps to main, and appears only when the keyboard reaches it. (`a.skip`)
5. **A page you can navigate by structure** (Result): Screen reader users jump by landmark and by heading, and search engines see the article. (`assistive tools`)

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

**style.css**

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

## What every part does

| Code | What it does |
|---|---|
| `<header> and <footer>` | Introductory and closing content. At the top of the page they are the banner and the footer of the site. Inside an article or section they head and close that part only. |
| `<nav aria-label="Main">` | A block of navigation links. When a page has more than one nav, each needs its own label so a screen reader can tell them apart. |
| `<main>` | The central content of the page. Use one per page. It is the target a screen reader user jumps to. |
| `<article>` | A self-contained piece that would make sense on its own: a post, a comment, a product card. A comment is an article of its own, inside the comments section. |
| `<section>` | A thematic group with a heading. If it has no heading, a div is usually the better choice. |
| `<aside>` | Related content that is not the main flow: a sidebar, a pull quote, a note. |
| `<time datetime="2026-03-14">` | A date or time in a form a machine can read, while the text can be written for people. |
| `<address>` | Contact information for the page or the nearest article. It is not for any postal address. |
| `aria-labelledby` | Names a landmark using the text of another element, here the heading inside it. |
| `Skip link` | The first link on the page, to the main content. It is hidden off screen until it gets focus, so keyboard users do not have to tab through the whole menu on every page. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 1, 2 and 3 have solutions. Try them first.

## Next

Next: [16 Embeds and Dialog](../16-embeds-and-dialog/README.md) brings in other documents and a modal dialog.
