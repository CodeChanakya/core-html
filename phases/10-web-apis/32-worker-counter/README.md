# 32 · Worker Counter

**Phase 10 · Web APIs** &nbsp;|&nbsp; **Level:** Advanced &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: Web Workers, postMessage, The main thread, importScripts &nbsp;|&nbsp; Course material: Topic 54

---

## The problem

A page has one main thread. It draws the screen, runs your scripts and answers clicks, one thing at a time. Give it a long calculation and it can do nothing else until it finishes: the page freezes, buttons stop working, animations stop. A Web Worker is a second thread that runs a script away from the page and talks to it only by messages.

This page counts primes up to a limit in two ways, once on the page and once in a worker, while a heartbeat ticks and a Tap me button waits for clicks. On the page, the heartbeat stops and the longest pause jumps to hundreds of milliseconds. In the worker, the heartbeat carries on and every tap is counted. This project needs a local web server, because browsers do not start workers from a double-clicked file.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-32.svg"><img alt="Flow of Project 32, Worker Counter, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-32.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A restaurant with one waiter: if the waiter stops to cook, nobody gets served. With a kitchen behind the pass, the waiter keeps serving and the kitchen sends the food out when it is ready. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Workers share nothing with the page: no DOM, no window, no variables. Large data is best handed over with transferable objects, which move the memory instead of copying it. Many real pages use one worker for parsing, search or image work. |

<details>
<summary>Text version of the flow</summary>

1. **A job is handed to the worker** (Input): postMessage copies the limit across. The page does not wait for an answer. (`postMessage`)
2. **The worker runs on its own thread** (Work): It loads the same primes.js and works away from the page. (`new Worker, importScripts`)
3. **The page carries on** (Work): The heartbeat keeps ticking and every tap on Tap me is counted. (`main thread`)
4. **The numbers prove it** (Check): The longest pause stays short with a worker and jumps to hundreds of milliseconds on the page. (`heartbeat, gap`)
5. **The answer arrives as a message** (Result): onmessage shows it, then the worker is terminated to free its memory. (`onmessage, terminate`)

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

> **This project needs a local web server.** Browsers refuse to start a Web Worker from a double-clicked page. Open a terminal in the repository folder, run `python3 -m http.server 8080`, and open `http://localhost:8080/phases/10-web-apis/32-worker-counter/index.html`. (In VS Code, the Live Server extension does the same.) Without it the page shows a message that says what to do.

## The code

**index.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Worker Counter</title>
  <link rel="stylesheet" href="style.css">
  <script src="primes.js" defer></script>
  <script src="counter.js" defer></script>
</head>
<body>
  <header>
    <h1>Worker Counter</h1>
  </header>
  <main>
    <p>Count the primes up to a limit, the slow way, two ways. While it runs, keep pressing Tap me and watch the heartbeat.</p>
    <p>A worker needs a web server: run <code>python3 -m http.server 8080</code> in the repository folder and open this page from <code>localhost:8080</code>.</p>

    <p>
      <label for="limit">Count the primes up to</label>
      <select id="limit" name="limit">
        <option value="1000000">1 million</option>
        <option value="10000000">10 million</option>
        <option value="100000000" selected>100 million</option>
      </select>
    </p>
    <p class="row">
      <button type="button" class="btn" id="run-worker">Count in a worker</button>
      <button type="button" class="btn warn" id="run-block">Count on the page</button>
      <button type="button" class="btn secondary" id="reset">Reset</button>
    </p>
    <p id="status" role="status">Ready.</p>
    <p class="big" id="result"></p>

    <section aria-labelledby="h-live">
      <h2 id="h-live">Is the page alive?</h2>
      <dl>
        <dt>Heartbeat ticks</dt><dd id="ticks">0</dd>
        <dt>Longest pause (ms)</dt><dd id="gap">0</dd>
        <dt>Taps</dt><dd id="taps">0</dd>
      </dl>
      <p><button type="button" class="btn" id="tap">Tap me</button></p>
    </section>
  </main>
</body>
</html>
```

**style.css**

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #1a1a1a; line-height: 1.5; }
header { padding: 1rem; background-color: #bf360c; color: #ffffff; }
header h1 { margin: 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h2 { color: #bf360c; }
:focus-visible { outline: 3px solid #f5a300; outline-offset: 2px; }

.row { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.btn { font: inherit; font-weight: 600; padding: 0.5rem 1rem; background-color: #bf360c; color: #ffffff; border: 2px solid #bf360c; border-radius: 8px; cursor: pointer; }
.btn.warn { background-color: #4a5560; border-color: #4a5560; }
.btn.secondary { background-color: #ffffff; color: #bf360c; }
select { font: inherit; padding: 0.3rem 0.5rem; }
.big { font-size: 1.25rem; font-weight: 600; min-height: 1.75rem; }
code { background-color: #eef1f4; padding: 0.1rem 0.3rem; border-radius: 4px; }
dl { display: grid; grid-template-columns: max-content 1fr; gap: 0.25rem 1rem; }
dt { font-weight: 600; }
dd { margin: 0; font-variant-numeric: tabular-nums; }
```

## What every part does

| Code | What it does |
|---|---|
| `primes.js` | A plain function with no page code in it. Because it touches nothing on the page, both the page and the worker can load it. |
| `new Worker(url)` | Starts a second thread running that file. It has no access to the page, the DOM or the window. |
| `worker.postMessage(value)` | Sends a copy of a value to the worker. Only simple data travels: numbers, strings, arrays, plain objects. |
| `self.onmessage in the worker` | The worker waits for a message, does the work and replies with self.postMessage. |
| `new URL("worker.js", document.currentScript.src)` | Finds the worker file next to the script that starts it. A plain relative path is read from the page's folder, which breaks when the same script is used from another page. |
| `importScripts("primes.js")` | Loads another script into the worker, so the same function is used in both places. |
| `worker.onmessage on the page` | Receives the answer later. The page never waits; it is told when the answer is ready. |
| `worker.terminate()` | Stops the worker and frees its memory once the job is done. |
| `The heartbeat` | A setInterval that ticks every 100 ms and records the longest gap between ticks. A frozen page cannot tick, so the gap shows the freeze. |
| `setTimeout(..., 50) before blocking` | Gives the browser one frame to show "Working..." before the page freezes. Without it the message would never appear. |
| `worker.onerror` | A worker that cannot start, for example from file://, reports an error here, and the page can say what to do. |
| `Typed array Uint8Array` | A fixed block of bytes: the fast, compact way to keep millions of flags. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 3 and 4 have solutions. Try them first.

## Next

Next: [33 Live Ticker](../33-live-ticker/README.md) receives updates pushed by a server, with server-sent events.
