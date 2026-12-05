# Exercises · Project 33 · Live Ticker

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 3 and 5 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Start the server in a terminal, open the page and watch. Then stop the server with Ctrl+C. What does the status line say, and what happens when you start it again?

<details><summary>Hint</summary>

The browser reconnects by itself, after the retry time the server asked for.

</details>

### 2. Beginner

Open the dev tools Network panel, find the events request and look at what it receives.

<details><summary>Hint</summary>

Look for the EventStream tab or the Response tab: plain text, one block per event.

</details>

### 3. Beginner

Change the heading color and the price size in the CSS.

<details><summary>Hint</summary>

CSS only.

</details>

### 4. Intermediate

Make the server send a tick every second instead of five times a second. Which file changes?

<details><summary>Hint</summary>

INTERVAL in server.mjs. Stop and start the server to pick it up.

</details>

### 5. Intermediate

Show the time each event arrived, beside its price.

<details><summary>Hint</summary>

new Date().toLocaleTimeString() inside the tick listener.

</details>

### 6. Challenge

Add a Delete button on a notice. Then explain why the Pause button alone cannot make the stream send fewer events.

<details><summary>Hint</summary>

Pause only closes the client side. To change what is sent, the page must tell the server, with a query string or a separate request.

</details>

