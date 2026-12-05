# Solutions · Project 16 · Embeds and Dialog

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 1: A third question

File: [`ex01.html`](ex01.html) and [`ex01.css`](ex01.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Embeds and Dialog</title>
  <link rel="stylesheet" href="style.css">
  <script src="../dialog.js" defer></script>
</head>
<body>
  <header>
    <h1>Embeds and Dialog</h1>
  </header>
  <main>
    <section aria-labelledby="h-frame">
      <h2 id="h-frame">An embedded page</h2>
      <p>An iframe shows another page inside this one. Always give it a title.</p>
      <iframe src="../pages/embed.html" title="A small page about iframes" width="600" height="180" loading="lazy" sandbox></iframe>
    </section>

    <section aria-labelledby="h-faq">
      <h2 id="h-faq">Questions</h2>
      <details open>
        <summary>What does details do?</summary>
        <p>It shows or hides content when the summary is clicked, with no script.</p>
      </details>
      <details>
        <summary>Is it keyboard friendly?</summary>
        <p>Yes. Tab to the summary and press Enter or Space.</p>
      </details>
      <details>
        <summary>Can I style it?</summary>
        <p>Yes. The summary and the content are ordinary elements.</p>
      </details>
    </section>

    <section aria-labelledby="h-dialog">
      <h2 id="h-dialog">A dialog</h2>
      <button type="button" id="open-dialog" class="btn">Open the dialog</button>
      <p id="result" role="status">No choice made yet.</p>
      <dialog id="dlg" aria-labelledby="dlg-title">
        <h3 id="dlg-title">Delete this note?</h3>
        <p>This cannot be undone.</p>
        <form method="dialog">
          <button type="submit" value="cancel" class="btn">Cancel</button>
          <button type="submit" value="delete" class="btn danger">Delete</button>
        </form>
      </dialog>
    </section>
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
main { max-width: 44rem; margin: 0 auto; padding: 1rem; }
h2 { color: #123524; }
iframe { max-width: 100%; border: 2px solid #8a97a3; border-radius: 8px; }

details { border: 1px solid #8a97a3; border-radius: 8px; padding: 0.5rem 1rem; margin-bottom: 0.5rem; }
summary { cursor: pointer; font-weight: 600; }

.btn {
  font: inherit; font-weight: 600; padding: 0.6rem 1.1rem;
  background-color: #0b5cad; color: #ffffff;
  border: 0; border-radius: 8px; cursor: pointer;
}
.danger { background-color: #b3261e; }
.btn:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

/* The browser draws the dialog in the top layer, and ::backdrop is the dimmed page behind it. */
dialog { border: 0; border-radius: 12px; padding: 1.5rem; max-width: 24rem; }
dialog::backdrop { background-color: rgba(0, 0, 0, 0.5); }
dialog form { display: flex; gap: 0.75rem; justify-content: flex-end; }
```

## Exercise 2: A different question

File: [`ex02.html`](ex02.html) and [`ex02.css`](ex02.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Embeds and Dialog</title>
  <link rel="stylesheet" href="style.css">
  <script src="../dialog.js" defer></script>
</head>
<body>
  <header>
    <h1>Embeds and Dialog</h1>
  </header>
  <main>
    <section aria-labelledby="h-frame">
      <h2 id="h-frame">An embedded page</h2>
      <p>An iframe shows another page inside this one. Always give it a title.</p>
      <iframe src="../pages/embed.html" title="A small page about iframes" width="600" height="180" loading="lazy" sandbox></iframe>
    </section>

    <section aria-labelledby="h-faq">
      <h2 id="h-faq">Questions</h2>
      <details open>
        <summary>What does details do?</summary>
        <p>It shows or hides content when the summary is clicked, with no script.</p>
      </details>
      <details>
        <summary>Is it keyboard friendly?</summary>
        <p>Yes. Tab to the summary and press Enter or Space.</p>
      </details>
    </section>

    <section aria-labelledby="h-dialog">
      <h2 id="h-dialog">A dialog</h2>
      <button type="button" id="open-dialog" class="btn">Open the dialog</button>
      <p id="result" role="status">No choice made yet.</p>
      <dialog id="dlg" aria-labelledby="dlg-title">
        <h3 id="dlg-title">Leave without saving?</h3>
        <p>Your changes will be lost.</p>
        <form method="dialog">
          <button type="submit" value="cancel" class="btn">Cancel</button>
          <button type="submit" value="leave" class="btn danger">Leave</button>
        </form>
      </dialog>
    </section>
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
main { max-width: 44rem; margin: 0 auto; padding: 1rem; }
h2 { color: #123524; }
iframe { max-width: 100%; border: 2px solid #8a97a3; border-radius: 8px; }

details { border: 1px solid #8a97a3; border-radius: 8px; padding: 0.5rem 1rem; margin-bottom: 0.5rem; }
summary { cursor: pointer; font-weight: 600; }

.btn {
  font: inherit; font-weight: 600; padding: 0.6rem 1.1rem;
  background-color: #0b5cad; color: #ffffff;
  border: 0; border-radius: 8px; cursor: pointer;
}
.danger { background-color: #b3261e; }
.btn:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

/* The browser draws the dialog in the top layer, and ::backdrop is the dimmed page behind it. */
dialog { border: 0; border-radius: 12px; padding: 1.5rem; max-width: 24rem; }
dialog::backdrop { background-color: rgba(0, 0, 0, 0.5); }
dialog form { display: flex; gap: 0.75rem; justify-content: flex-end; }
```

## Exercise 4: An exclusive group

File: [`ex04.html`](ex04.html) and [`ex04.css`](ex04.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Embeds and Dialog</title>
  <link rel="stylesheet" href="style.css">
  <script src="../dialog.js" defer></script>
</head>
<body>
  <header>
    <h1>Embeds and Dialog</h1>
  </header>
  <main>
    <section aria-labelledby="h-frame">
      <h2 id="h-frame">An embedded page</h2>
      <p>An iframe shows another page inside this one. Always give it a title.</p>
      <iframe src="../pages/embed.html" title="A small page about iframes" width="600" height="180" loading="lazy" sandbox></iframe>
    </section>

    <section aria-labelledby="h-faq">
      <h2 id="h-faq">Questions</h2>
      <details open name="faq">
        <summary>What does details do?</summary>
        <p>It shows or hides content when the summary is clicked, with no script.</p>
      </details>
      <details name="faq">
        <summary>Is it keyboard friendly?</summary>
        <p>Yes. Tab to the summary and press Enter or Space.</p>
      </details>
    </section>

    <section aria-labelledby="h-dialog">
      <h2 id="h-dialog">A dialog</h2>
      <button type="button" id="open-dialog" class="btn">Open the dialog</button>
      <p id="result" role="status">No choice made yet.</p>
      <dialog id="dlg" aria-labelledby="dlg-title">
        <h3 id="dlg-title">Delete this note?</h3>
        <p>This cannot be undone.</p>
        <form method="dialog">
          <button type="submit" value="cancel" class="btn">Cancel</button>
          <button type="submit" value="delete" class="btn danger">Delete</button>
        </form>
      </dialog>
    </section>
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
main { max-width: 44rem; margin: 0 auto; padding: 1rem; }
h2 { color: #123524; }
iframe { max-width: 100%; border: 2px solid #8a97a3; border-radius: 8px; }

details { border: 1px solid #8a97a3; border-radius: 8px; padding: 0.5rem 1rem; margin-bottom: 0.5rem; }
summary { cursor: pointer; font-weight: 600; }

.btn {
  font: inherit; font-weight: 600; padding: 0.6rem 1.1rem;
  background-color: #0b5cad; color: #ffffff;
  border: 0; border-radius: 8px; cursor: pointer;
}
.danger { background-color: #b3261e; }
.btn:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

/* The browser draws the dialog in the top layer, and ::backdrop is the dimmed page behind it. */
dialog { border: 0; border-radius: 12px; padding: 1.5rem; max-width: 24rem; }
dialog::backdrop { background-color: rgba(0, 0, 0, 0.5); }
dialog form { display: flex; gap: 0.75rem; justify-content: flex-end; }
```

