# 21 · Video Lesson Page

**Phase 08 · Media and graphics** &nbsp;|&nbsp; **Level:** Intermediate &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: video, track and captions, poster, Responsive video &nbsp;|&nbsp; Course material: Topic 42

---

## The problem

Video has more ways to go wrong than any other element: it may not play in a browser, it may be wider than a phone, it shows a black box until it loads, and it is useless to anyone who cannot hear it.

This page plays one clip with two formats, a poster picture, a captions file and a speed control, and it stays inside a narrow screen. Captions are a separate file that browsers refuse to read from a double-clicked page, so this project needs a local web server. The Run it section says how.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-21.svg"><img alt="Flow of Project 21, Video Lesson Page, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-21.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A cinema with subtitles: a poster outside, a projector that picks the film reel it can run, and words at the bottom of the screen. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Caption tracks are fetched with CORS rules, so from file:// the origin is opaque and the track is refused. That is why this project needs a local server. |

<details>
<summary>Text version of the flow</summary>

1. **The poster is shown** (Input): Before anything loads, the poster picture says what is here and holds the space. (`poster`)
2. **The browser picks a source** (Work): It tries mp4 first and falls back to webm if it cannot decode the first. (`source type`)
3. **Captions load from their own file** (Work): Each cue is a time range and text. A web server is needed because file:// is blocked. (`track, WebVTT`)
4. **The speed control sets playbackRate** (Check): A select, with a real label, changes how fast the clip plays. (`playbackRate`)
5. **The picture fits any screen** (Result): max-width and a reserved size keep the video inside a narrow phone without a sideways scroll. (`max-width`)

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

> **This project needs a local web server.** Browsers refuse to load caption files from a double-clicked page. Open a terminal in the repository folder, run `python3 -m http.server 8080`, and open `http://localhost:8080/phases/08-media/21-video-lesson-page/index.html`. (In VS Code, the Live Server extension does the same.) Everything else on the page works without it.

## The code

**index.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Video Lesson Page</title>
  <link rel="stylesheet" href="style.css">
  <script src="speed.js" defer></script>
</head>
<body>
  <header>
    <h1>Video Lesson</h1>
    <p>One short clip, done properly.</p>
  </header>
  <main>
    <section aria-labelledby="h-video">
      <h2 id="h-video">Lesson 1: The test pattern</h2>
      <video id="lesson" controls playsinline preload="metadata" poster="poster.svg" width="320" height="180">
        <source src="lesson.mp4" type="video/mp4">
        <source src="lesson.webm" type="video/webm">
        <track kind="captions" src="captions.vtt" srclang="en" label="English" default>
        <p>Your browser cannot play video. <a href="lesson.mp4">Download the lesson</a> instead.</p>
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

**style.css**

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

## What every part does

| Code | What it does |
|---|---|
| `<video controls playsinline>` | The player. controls gives play, volume and full screen. playsinline stops phones from forcing full screen the moment you press play. |
| `poster="poster.svg"` | The picture shown before playback. Without it you see a black box, or the first frame once it loads. |
| `width and height` | Reserve the space before the video loads, so the page does not jump. CSS then shrinks it with max-width and height: auto. |
| `<source type>` | One file per format, in order of preference. mp4 plays almost everywhere; webm is a smaller alternative. |
| `<track kind="captions">` | A text file of what is said and heard, with times. kind="subtitles" is only a translation of speech; captions also include sounds. |
| `srclang and label` | The language code and the name shown in the captions menu. |
| `default` | Turns this track on by default. |
| `captions.vtt` | A WebVTT file: the line WEBVTT, then cues made of a time range and some text. |
| `video::cue` | Styles the caption text. Only a few properties are allowed, such as color, background and font size. |
| `playbackRate` | A property of the video element. 1 is normal speed. The select just copies its value into it. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 1, 2 and 5 have solutions. Try them first.

## Next

Next: [22 Canvas Sketchpad](../22-canvas-sketchpad/README.md) draws your own pictures with the canvas element.
