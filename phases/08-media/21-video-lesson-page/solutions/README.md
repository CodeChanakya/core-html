# Solutions · Project 21 · Video Lesson Page

Try the exercise first. Each solution is a full page you can open in a browser.

## Exercise 1: No poster

File: [`ex01.html`](ex01.html) and [`ex01.css`](ex01.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Video Lesson Page</title>
  <link rel="stylesheet" href="style.css">
  <script src="../speed.js" defer></script>
</head>
<body>
  <header>
    <h1>Video Lesson</h1>
    <p>One short clip, done properly.</p>
  </header>
  <main>
    <section aria-labelledby="h-video">
      <h2 id="h-video">Lesson 1: The test pattern</h2>
      <video id="lesson" controls playsinline preload="metadata" width="320" height="180">
        <source src="../lesson.mp4" type="video/mp4">
        <source src="../lesson.webm" type="video/webm">
        <track kind="captions" src="../captions.vtt" srclang="en" label="English" default>
        <p>Your browser cannot play video. <a href="../lesson.mp4">Download the lesson</a> instead.</p>
      </video>

      <p>
        <label for="speed">Speed</label>
        <select id="speed" name="speed">
          <option value="0.5">0.5x</option>
          <option value="1" selected>1x</option>
          <option value="1.5">1.5x</option>
          <option value="2">2x</option>
        </select>
      </p>
      <p id="speed-note" role="status">Playing at 1x</p>
    </section>

    <section aria-labelledby="h-notes">
      <h2 id="h-notes">What is in the clip</h2>
      <p>A six second test pattern with a moving counter and a steady tone. The captions describe the picture, because the clip has no speech.</p>
      <p>Captions load from a separate file, so this page needs a web server to show them: run <code>python3 -m http.server 8080</code> in the repository folder and open it from <code>localhost:8080</code>.</p>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #1b2a41; color: #ffffff; }
header h1 { margin: 0; }
header p { margin: 0.25rem 0 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #1b2a41; }

/* Keep the picture inside narrow screens and keep its shape. */
video { display: block; max-width: 100%; height: auto; background-color: #000000; border-radius: 8px; }

/* Style the captions with ::cue. Only a few properties are allowed. */
video::cue { background-color: rgba(0, 0, 0, 0.8); color: #ffffff; font-size: 1.1rem; }

select { font: inherit; padding: 0.3rem 0.5rem; }
select:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
code { background-color: #eef1f4; padding: 0.1rem 0.3rem; border-radius: 4px; }
```

## Exercise 2: A muted video

File: [`ex02.html`](ex02.html) and [`ex02.css`](ex02.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Video Lesson Page</title>
  <link rel="stylesheet" href="style.css">
  <script src="../speed.js" defer></script>
</head>
<body>
  <header>
    <h1>Video Lesson</h1>
    <p>One short clip, done properly.</p>
  </header>
  <main>
    <section aria-labelledby="h-video">
      <h2 id="h-video">Lesson 1: The test pattern</h2>
      <video id="lesson" controls playsinline muted preload="metadata" poster="../poster.svg" width="320" height="180">
        <source src="../lesson.mp4" type="video/mp4">
        <source src="../lesson.webm" type="video/webm">
        <track kind="captions" src="../captions.vtt" srclang="en" label="English" default>
        <p>Your browser cannot play video. <a href="../lesson.mp4">Download the lesson</a> instead.</p>
      </video>

      <p>
        <label for="speed">Speed</label>
        <select id="speed" name="speed">
          <option value="0.5">0.5x</option>
          <option value="1" selected>1x</option>
          <option value="1.5">1.5x</option>
          <option value="2">2x</option>
        </select>
      </p>
      <p id="speed-note" role="status">Playing at 1x</p>
    </section>

    <section aria-labelledby="h-notes">
      <h2 id="h-notes">What is in the clip</h2>
      <p>A six second test pattern with a moving counter and a steady tone. The captions describe the picture, because the clip has no speech.</p>
      <p>Captions load from a separate file, so this page needs a web server to show them: run <code>python3 -m http.server 8080</code> in the repository folder and open it from <code>localhost:8080</code>.</p>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #1b2a41; color: #ffffff; }
header h1 { margin: 0; }
header p { margin: 0.25rem 0 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #1b2a41; }

/* Keep the picture inside narrow screens and keep its shape. */
video { display: block; max-width: 100%; height: auto; background-color: #000000; border-radius: 8px; }

/* Style the captions with ::cue. Only a few properties are allowed. */
video::cue { background-color: rgba(0, 0, 0, 0.8); color: #ffffff; font-size: 1.1rem; }

select { font: inherit; padding: 0.3rem 0.5rem; }
select:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
code { background-color: #eef1f4; padding: 0.1rem 0.3rem; border-radius: 4px; }
```

## Exercise 5: A fluid player

File: [`ex05.html`](ex05.html) and [`ex05.css`](ex05.css)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Video Lesson Page</title>
  <link rel="stylesheet" href="style.css">
  <script src="../speed.js" defer></script>
</head>
<body>
  <header>
    <h1>Video Lesson</h1>
    <p>One short clip, done properly.</p>
  </header>
  <main>
    <section aria-labelledby="h-video">
      <h2 id="h-video">Lesson 1: The test pattern</h2>
      <video id="lesson" controls playsinline preload="metadata" poster="../poster.svg" width="320" height="180">
        <source src="../lesson.mp4" type="video/mp4">
        <source src="../lesson.webm" type="video/webm">
        <track kind="captions" src="../captions.vtt" srclang="en" label="English" default>
        <p>Your browser cannot play video. <a href="../lesson.mp4">Download the lesson</a> instead.</p>
      </video>

      <p>
        <label for="speed">Speed</label>
        <select id="speed" name="speed">
          <option value="0.5">0.5x</option>
          <option value="1" selected>1x</option>
          <option value="1.5">1.5x</option>
          <option value="2">2x</option>
        </select>
      </p>
      <p id="speed-note" role="status">Playing at 1x</p>
    </section>

    <section aria-labelledby="h-notes">
      <h2 id="h-notes">What is in the clip</h2>
      <p>A six second test pattern with a moving counter and a steady tone. The captions describe the picture, because the clip has no speech.</p>
      <p>Captions load from a separate file, so this page needs a web server to show them: run <code>python3 -m http.server 8080</code> in the repository folder and open it from <code>localhost:8080</code>.</p>
    </section>
  </main>
</body>
</html>
```

Styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #1b2a41; color: #ffffff; }
header h1 { margin: 0; }
header p { margin: 0.25rem 0 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #1b2a41; }

/* Keep the picture inside narrow screens and keep its shape. */
video { display: block; width: 100%; max-width: 40rem; aspect-ratio: 16 / 9; height: auto; background-color: #000000; border-radius: 8px; }

/* Style the captions with ::cue. Only a few properties are allowed. */
video::cue { background-color: rgba(0, 0, 0, 0.8); color: #ffffff; font-size: 1.1rem; }

select { font: inherit; padding: 0.3rem 0.5rem; }
select:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
code { background-color: #eef1f4; padding: 0.1rem 0.3rem; border-radius: 4px; }
```

