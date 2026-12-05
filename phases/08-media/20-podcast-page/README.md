# 20 · Podcast Page

**Phase 08 · Media and graphics** &nbsp;|&nbsp; **Level:** Intermediate &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: audio, source and fallback, Download link, Transcript &nbsp;|&nbsp; Course material: Topic 41

---

## The problem

Sound is easy to add and easy to get wrong. The page needs to play on any browser, say what it is before the file loads, offer the file for download, and give people who cannot hear it, or would rather read it, the same content as text.

This page has an audio player with two formats and a fallback, chapter buttons that jump to a time, a download link and a written transcript. The audio never starts by itself.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-20.svg"><img alt="Flow of Project 20, Podcast Page, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-20.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A radio with a printed program: the player plays the sound, the buttons skip to a part, and the paper transcript says what it all means. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | play() returns a promise that rejects if the browser blocks playback, for example without a user gesture. Here it is always called from a click handler, so it is allowed. In production, handle the rejection. |

<details>
<summary>Text version of the flow</summary>

1. **Two source files** (Input): The same recording as MP3 and as Ogg, so any browser finds a format it can play. (`source type`)
2. **The browser picks one** (Work): It plays the first source it understands and ignores the rest. (`audio`)
3. **A button sets the time** (Work): The script reads data-time and moves the playhead, then calls play(). (`currentTime, play()`)
4. **The page says what is happening** (Check): A status line tells every user, with a screen reader or without, what started. (`role="status"`)
5. **The transcript backs it up** (Result): The same content as text for anyone who cannot or will not listen. (`Transcript`)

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
  <title>Podcast Page</title>
  <link rel="stylesheet" href="style.css">
  <script src="chapters.js" defer></script>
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
        <source src="episode.mp3" type="audio/mpeg">
        <source src="episode.ogg" type="audio/ogg">
        <p>Your browser cannot play audio. <a href="episode.mp3">Download the episode</a> instead.</p>
      </audio>
      <p><a href="episode.mp3" download>Download the MP3 (18 KB)</a></p>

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

**style.css**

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

## What every part does

| Code | What it does |
|---|---|
| `<audio controls>` | The player. Without controls there is nothing to press, and the sound is unreachable. |
| `preload="metadata"` | Load only the length and basic details up front, not the whole file. Other values: none (nothing), auto (let the browser decide). |
| `<source src type>` | One file per format, listed in order of preference. The browser plays the first one it understands, so the type attribute saves it from downloading a file it cannot use. |
| `<p> inside audio` | Fallback content, shown only by browsers that do not know the audio element. Give them the link. |
| `<a href download>` | Offers the file as a download rather than opening it in the browser. |
| `data-time="2"` | A custom data attribute. The script reads it as button.dataset.time and uses it as the start time in seconds. |
| `player.currentTime = ...` | Moves the playhead. Setting it before metadata has loaded does not work, which is one reason for preload="metadata". |
| `player.play()` | Starts playback. Browsers only allow this after a user action such as a click, which is why audio never starts by itself. |
| `role="status"` | A polite live region. A screen reader reads the new text without moving focus. |
| `Transcript` | The same content as text. It helps people who cannot hear, who are somewhere silent, or who simply read faster than they listen. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 2, 4 and 5 have solutions. Try them first.

## Next

Next: [21 Video Lesson Page](../21-video-lesson-page/README.md) adds pictures: the video element, captions and a poster.
