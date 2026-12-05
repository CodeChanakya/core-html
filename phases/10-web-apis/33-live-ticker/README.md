# 33 · Live Ticker

**Phase 10 · Web APIs** &nbsp;|&nbsp; **Level:** Advanced &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: Server-sent events, EventSource, Named events, Reconnecting &nbsp;|&nbsp; Course material: Topic 55

---

## The problem

Usually a page asks and a server answers. For prices, scores, progress bars and notifications the server needs to speak first. Server-sent events are the simplest way: the page opens one long connection, and the server writes events down it whenever it has something to say.

This page connects to a small Node server that sends a price five times a second and a notice every fifth event. It shows the latest prices, lists notices, and has Pause and Resume buttons. When it resumes, it tells the server the last event it saw, so nothing is missed. The server ships with the project (server.mjs), and you start it with node server.mjs before you open the page.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-33.svg"><img alt="Flow of Project 33, Live Ticker, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-33.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A radio station: you tune in once and the programme arrives by itself. If the signal drops, the radio keeps trying, and you can say where in the programme you stopped. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Server-sent events carry text one way, from server to page, and reconnect automatically. For two-way traffic, use WebSockets. A browser allows only about six connections per site over HTTP/1.1, so a page with many event streams should share one. |

<details>
<summary>Text version of the flow</summary>

1. **The page opens one connection** (Input): new EventSource keeps a single request open. No polling, no repeated asking. (`EventSource`)
2. **The server writes events** (Work): Each one has an id, a name and data, and ends with a blank line. (`text/event-stream`)
3. **Named listeners handle each kind** (Work): tick updates the price and the list. notice adds a line to the notices. (`addEventListener`)
4. **Resume asks for the next event** (Check): The new request carries from=lastId, and the Missed counter proves nothing was skipped. (`lastEventId, from`)
5. **The right things are announced** (Result): The status line is a live region. The fast ticker is not, so a screen reader is not flooded. (`role="status"`)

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

> **This project needs its own small server.** The page listens to a small Node server that pushes events. Open a terminal in this folder, run `node server.mjs` (it needs Node.js), leave it running, and then open `index.html`. If the server is not running, the page says so.

## The code

**index.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Live Ticker</title>
  <link rel="stylesheet" href="style.css">
  <script src="ticker.js" defer></script>
</head>
<body>
  <header>
    <h1>Live Ticker</h1>
  </header>
  <main>
    <p>A server pushes a new price five times a second. Start it with <code>node server.mjs</code> in this folder, then open this page.</p>

    <p id="status" role="status">Connecting...</p>
    <p class="row">
      <button type="button" class="btn" id="pause">Pause</button>
      <button type="button" class="btn secondary" id="resume">Resume</button>
    </p>

    <section aria-labelledby="h-now">
      <h2 id="h-now">Now</h2>
      <dl>
        <dt>Price</dt><dd id="price">&ndash;</dd>
        <dt>Ticks received</dt><dd id="count">0</dd>
        <dt>Events missed</dt><dd id="missed">0</dd>
      </dl>
    </section>

    <div class="cols">
      <section aria-labelledby="h-log">
        <h2 id="h-log">Latest ticks</h2>
        <ol id="log"></ol>
      </section>
      <section aria-labelledby="h-notices">
        <h2 id="h-notices">Notices</h2>
        <ul id="notices"></ul>
      </section>
    </div>
    <p class="hint">The list is not a live region on purpose. A screen reader that announced five updates a second would be unusable. The status line announces only the changes that matter.</p>
  </main>
</body>
</html>
```

**style.css**

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #01579b; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #01579b; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

.row { display: flex; gap: 0.5rem; }
.btn { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: #01579b; color: #ffffff; border: 2px solid #01579b; border-radius: 8px; cursor: pointer; }
.btn.secondary { background-color: #ffffff; color: #01579b; }
code { background-color: #eef1f4; padding: 0.1rem 0.3rem; border-radius: 4px; }
dl { display: grid; grid-template-columns: max-content 1fr; gap: 0.25rem 1rem; }
dt { font-weight: 600; }
dd { margin: 0; font-variant-numeric: tabular-nums; }
.cols { display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 1rem; }
ol, ul { margin: 0; padding-left: 1.25rem; min-height: 6rem; }
.hint { color: #4a5560; font-size: 0.9rem; }
```

## What every part does

| Code | What it does |
|---|---|
| `new EventSource(url)` | Opens a one-way connection from the server to the page. The browser keeps it open and reconnects on its own if it drops. |
| `source.onopen` | Fires when the connection is made. The status line says Connected. |
| `addEventListener("tick", ...)` | Listens for events the server named "tick". Each name gets its own listener, so the page code stays tidy. |
| `event.data` | The text the server sent. Here it is JSON, so JSON.parse turns it into an object. |
| `event.lastEventId` | The id the server gave that event. The browser remembers it and sends it back on a reconnect. |
| `source.onerror` | Fires when the connection fails or drops. The browser retries by itself; the page just reports it. |
| `source.close()` | Stops listening and stops the reconnecting. Pause calls this. |
| `?from=lastId` | On Resume the page opens a new stream and asks to start after the last id it saw, so the Missed counter stays at zero. |
| `text/event-stream` | The content type that tells the browser this response never ends and is a series of events. |
| `id, event and data lines` | An event is a few lines of text ending with a blank line: an id, a name and the data. |
| `retry: 1000` | The server tells the browser how long to wait before reconnecting, in milliseconds. |
| `Not a live region` | Five announcements a second would drown a screen reader. Only the status line is announced. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 3 and 5 have solutions. Try them first.

## Next

Next: Phase 11 starts. [34 Best-Practice Audit](../../11-quality/34-best-practice-audit/README.md) builds a small linter that checks a page against the rules you have learned.
