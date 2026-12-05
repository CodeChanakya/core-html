# 28 · Where Am I

**Phase 10 · Web APIs** &nbsp;|&nbsp; **Level:** Intermediate &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: Geolocation, Permission and errors, watchPosition, Feature detection &nbsp;|&nbsp; Course material: Topic 50

---

## The problem

A browser can tell a page where the user is, but only if the user agrees. That one fact shapes the whole API: it is asynchronous, it can be refused, it can fail, and a good page works in all of those cases.

This page asks for a position once, or follows it as it changes, and shows the latitude, longitude, accuracy and the distance to a landmark. It reports a refusal in plain words, because refusal is the first thing you will see. Then they grant a fake location and change it while the page is tracking, to prove each case works.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-28.svg"><img alt="Flow of Project 28, Where Am I, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-28.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | Asking a stranger where you are: they may refuse, they may take a while, and they may give you a rough answer, so be ready for all three. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Geolocation only works on secure pages: https:// or localhost (a double-clicked file is also treated as secure in Chrome). The accuracy value is a radius, not a promise; a position with an accuracy of 5000 metres is a rough guess, and a good page says so. |

<details>
<summary>Text version of the flow</summary>

1. **The user presses a button** (Input): Always ask in response to a click, never on load. Pages that ask at once get refused. (`click`)
2. **The browser asks for permission** (Work): The page waits. Nothing happens until the user decides. (`getCurrentPosition`)
3. **One of two functions is called** (Work): Success gets a position. Error gets a code that says why not. (`success, error`)
4. **Refusal is handled in words** (Check): Each error code has its own message, announced through a live region. (`error.code, role="status"`)
5. **Position, accuracy and distance** (Result): The numbers are shown, and watchPosition keeps them current until the user stops it. (`watchPosition, clearWatch`)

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
  <title>Where Am I</title>
  <link rel="stylesheet" href="style.css">
  <script src="geo.js" defer></script>
</head>
<body>
  <header>
    <h1>Where Am I</h1>
  </header>
  <main>
    <p>Press the button to ask the browser for your position. The browser will ask your permission first, and you can say no. Nothing on this page is sent anywhere.</p>

    <p class="row">
      <button type="button" class="btn" id="find">Find me</button>
      <button type="button" class="btn" id="track">Start tracking</button>
      <button type="button" class="btn" id="stop" disabled>Stop</button>
    </p>

    <p id="status" role="status">Not asked yet.</p>

    <section id="result" aria-labelledby="h-result" hidden>
      <h2 id="h-result">Your position</h2>
      <dl>
        <dt>Latitude</dt><dd id="lat"></dd>
        <dt>Longitude</dt><dd id="lon"></dd>
        <dt>Accuracy</dt><dd id="acc"></dd>
        <dt>Distance</dt><dd id="distance"></dd>
        <dt>Updates</dt><dd id="updates">0</dd>
      </dl>
    </section>
  </main>
</body>
</html>
```

**style.css**

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #00695c; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #00695c; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }
[hidden] { display: none; }

.row { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.btn { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: #00695c; color: #ffffff; border: 0; border-radius: 8px; cursor: pointer; }
.btn:disabled { background-color: #c4ccd4; color: #3a444d; cursor: not-allowed; }

dl { display: grid; grid-template-columns: max-content 1fr; gap: 0.25rem 1rem; }
dt { font-weight: 600; }
dd { margin: 0; font-variant-numeric: tabular-nums; }
```

## What every part does

| Code | What it does |
|---|---|
| `"geolocation" in navigator` | Feature detection: ask whether the browser has the API before using it, and turn the buttons off if not. |
| `getCurrentPosition(success, error, options)` | Asks once. It returns nothing; it calls one of the two functions later, when the user has answered and a position has been found. |
| `position.coords` | latitude, longitude and accuracy, the radius in metres within which the real position is likely to be. |
| `error.code` | Three codes: permission denied, position unavailable and timeout. Each needs a different message. |
| `timeout and maximumAge` | How long to wait for an answer, and how old a remembered position may be before the browser must look again. |
| `enableHighAccuracy` | Asks for GPS where there is one. More accurate, slower and heavier on the battery, so use it only when needed. |
| `watchPosition()` | Calls the success function every time the position changes. It returns an id. |
| `clearWatch(id)` | Stops the updates. Always give the user a way to stop being tracked. |
| `distanceKm()` | The haversine formula: the straight line distance over the surface of a sphere, from two latitude and longitude pairs. |
| `role="status"` | A live region: the screen reader says "Permission denied" without the user having to look for it. |
| `hidden on the result` | The position section stays out of sight, and out of the accessibility tree, until there is a position to show. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 3 and 4 have solutions. Try them first.

## Next

Next: [29 Kanban Board](../29-kanban-board/README.md) moves things with drag and drop, and makes sure a keyboard user can do the same.
