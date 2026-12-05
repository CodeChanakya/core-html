# Solutions · Project 20 · Podcast Page

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 2: A figure with a caption

File: [`ex02.html`](ex02.html) and [`ex02.css`](ex02.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Podcast Page</title>
  <link rel="stylesheet" href="style.css">
  <script src="../chapters.js" defer></script>
</head>
<body>
  <header>
    <h1>The Short Wave Podcast</h1>
    <p>Small sounds, explained.</p>
  </header>
  <main>
    <article aria-labelledby="h-ep">
      <h2 id="h-ep">Episode 1: Three Notes</h2>
      <p>A six second episode with three notes: low, middle and high.</p>

      <figure>
        <figcaption>Episode 1: Three Notes</figcaption>
      <audio id="episode" controls preload="metadata">
        <source src="../episode.mp3" type="audio/mpeg">
        <source src="../episode.ogg" type="audio/ogg">
        <p>Your browser cannot play audio. <a href="../episode.mp3">Download the episode</a> instead.</p>
      </audio>
      </figure>
      <p><a href="../episode.mp3" download>Download the MP3 (18 KB)</a></p>

      <h3>Chapters</h3>
      <ul class="chapters">
        <li><button type="button" class="btn" data-time="0">Low note</button></li>
        <li><button type="button" class="btn" data-time="2">Middle note</button></li>
        <li><button type="button" class="btn" data-time="4">High note</button></li>
      </ul>
      <p id="now" role="status">Nothing playing yet.</p>

      <section aria-labelledby="h-tr">
        <h3 id="h-tr">Transcript</h3>
        <p>There are no spoken words in this episode. This is what you hear.</p>
        <ol>
          <li><strong>0:00</strong> A low, steady note, about as low as a hum.</li>
          <li><strong>0:02</strong> The note steps up to the middle of the range.</li>
          <li><strong>0:04</strong> A third, higher note, then a short fade to silence.</li>
        </ol>
      </section>
    </article>
  </main>
  <footer>
    <p>Made for the Core HTML course.</p>
  </footer>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #3b1d6e; color: #ffffff; }
header h1 { margin: 0; }
header p { margin: 0.25rem 0 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
footer { max-width: 40rem; margin: 0 auto; padding: 1rem; color: #4a5560; }
audio { display: block; width: 100%; margin: 1rem 0; }

.chapters { list-style: none; display: flex; gap: 0.5rem; flex-wrap: wrap; padding: 0; }
.btn {
  font: inherit; font-weight: 600; padding: 0.5rem 1rem;
  background-color: #3b1d6e; color: #ffffff;
  border: 0; border-radius: 8px; cursor: pointer;
}
.btn:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

ol { padding-left: 1.25rem; }
a { color: #0b4f9c; }
```

## Exercise 4: A fourth chapter

File: [`ex04.html`](ex04.html) and [`ex04.css`](ex04.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Podcast Page</title>
  <link rel="stylesheet" href="style.css">
  <script src="../chapters.js" defer></script>
</head>
<body>
  <header>
    <h1>The Short Wave Podcast</h1>
    <p>Small sounds, explained.</p>
  </header>
  <main>
    <article aria-labelledby="h-ep">
      <h2 id="h-ep">Episode 1: Three Notes</h2>
      <p>A six second episode with three notes: low, middle and high.</p>

      <audio id="episode" controls preload="metadata">
        <source src="../episode.mp3" type="audio/mpeg">
        <source src="../episode.ogg" type="audio/ogg">
        <p>Your browser cannot play audio. <a href="../episode.mp3">Download the episode</a> instead.</p>
      </audio>
      <p><a href="../episode.mp3" download>Download the MP3 (18 KB)</a></p>

      <h3>Chapters</h3>
      <ul class="chapters">
        <li><button type="button" class="btn" data-time="0">Low note</button></li>
        <li><button type="button" class="btn" data-time="2">Middle note</button></li>
        <li><button type="button" class="btn" data-time="4">High note</button></li>
        <li><button type="button" class="btn" data-time="1">Early part</button></li>
      </ul>
      <p id="now" role="status">Nothing playing yet.</p>

      <section aria-labelledby="h-tr">
        <h3 id="h-tr">Transcript</h3>
        <p>There are no spoken words in this episode. This is what you hear.</p>
        <ol>
          <li><strong>0:00</strong> A low, steady note, about as low as a hum.</li>
          <li><strong>0:02</strong> The note steps up to the middle of the range.</li>
          <li><strong>0:04</strong> A third, higher note, then a short fade to silence.</li>
        </ol>
      </section>
    </article>
  </main>
  <footer>
    <p>Made for the Core HTML course.</p>
  </footer>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #3b1d6e; color: #ffffff; }
header h1 { margin: 0; }
header p { margin: 0.25rem 0 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
footer { max-width: 40rem; margin: 0 auto; padding: 1rem; color: #4a5560; }
audio { display: block; width: 100%; margin: 1rem 0; }

.chapters { list-style: none; display: flex; gap: 0.5rem; flex-wrap: wrap; padding: 0; }
.btn {
  font: inherit; font-weight: 600; padding: 0.5rem 1rem;
  background-color: #3b1d6e; color: #ffffff;
  border: 0; border-radius: 8px; cursor: pointer;
}
.btn:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

ol { padding-left: 1.25rem; }
a { color: #0b4f9c; }
```

## Exercise 5: A looping player

File: [`ex05.html`](ex05.html) and [`ex05.css`](ex05.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Podcast Page</title>
  <link rel="stylesheet" href="style.css">
  <script src="../chapters.js" defer></script>
</head>
<body>
  <header>
    <h1>The Short Wave Podcast</h1>
    <p>Small sounds, explained.</p>
  </header>
  <main>
    <article aria-labelledby="h-ep">
      <h2 id="h-ep">Episode 1: Three Notes</h2>
      <p>A six second episode with three notes: low, middle and high.</p>

      <audio id="episode" controls loop preload="metadata">
        <source src="../episode.mp3" type="audio/mpeg">
        <source src="../episode.ogg" type="audio/ogg">
        <p>Your browser cannot play audio. <a href="../episode.mp3">Download the episode</a> instead.</p>
      </audio>
      <p><a href="../episode.mp3" download>Download the MP3 (18 KB)</a></p>

      <h3>Chapters</h3>
      <ul class="chapters">
        <li><button type="button" class="btn" data-time="0">Low note</button></li>
        <li><button type="button" class="btn" data-time="2">Middle note</button></li>
        <li><button type="button" class="btn" data-time="4">High note</button></li>
      </ul>
      <p id="now" role="status">Nothing playing yet.</p>

      <section aria-labelledby="h-tr">
        <h3 id="h-tr">Transcript</h3>
        <p>There are no spoken words in this episode. This is what you hear.</p>
        <ol>
          <li><strong>0:00</strong> A low, steady note, about as low as a hum.</li>
          <li><strong>0:02</strong> The note steps up to the middle of the range.</li>
          <li><strong>0:04</strong> A third, higher note, then a short fade to silence.</li>
        </ol>
      </section>
    </article>
  </main>
  <footer>
    <p>Made for the Core HTML course.</p>
  </footer>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #3b1d6e; color: #ffffff; }
header h1 { margin: 0; }
header p { margin: 0.25rem 0 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
footer { max-width: 40rem; margin: 0 auto; padding: 1rem; color: #4a5560; }
audio { display: block; width: 100%; margin: 1rem 0; }

.chapters { list-style: none; display: flex; gap: 0.5rem; flex-wrap: wrap; padding: 0; }
.btn {
  font: inherit; font-weight: 600; padding: 0.5rem 1rem;
  background-color: #3b1d6e; color: #ffffff;
  border: 0; border-radius: 8px; cursor: pointer;
}
.btn:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

ol { padding-left: 1.25rem; }
a { color: #0b4f9c; }
```

