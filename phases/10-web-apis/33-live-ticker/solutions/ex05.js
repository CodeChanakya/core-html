// Receives events that a server pushes, with the browser's EventSource.
// The page never asks "is there anything new?". The server says so when there is.
const URL_BASE = 'http://localhost:8787/events';
const status = document.querySelector('#status');
const price = document.querySelector('#price');
const count = document.querySelector('#count');
const missedOut = document.querySelector('#missed');
const log = document.querySelector('#log');
const notices = document.querySelector('#notices');
let source = null;
let lastId = 0;
let ticks = 0;
let missed = 0;
let everOpened = false;

/** Adds a line to the top of a list and keeps at most five lines. */
function push(list, text) {
  const item = document.createElement('li');
  item.textContent = text;
  list.prepend(item);
  while (list.children.length > 5) list.lastChild.remove();
}

/** Notes the id of an event, and counts any that were skipped since the last one. */
function track(event) {
  const id = Number(event.lastEventId);
  if (lastId && id !== lastId + 1) missed += id - lastId - 1;
  lastId = id;
  missedOut.textContent = String(missed);
}

/** Opens the stream. When resuming, it asks the server to carry on after the last event seen. */
function connect() {
  source = new EventSource(lastId ? URL_BASE + '?from=' + lastId : URL_BASE);

  source.onopen = () => {
    everOpened = true;
    status.textContent = 'Connected.';
  };

  // A named event: the server wrote "event: tick", so only this listener hears it.
  source.addEventListener('tick', (event) => {
    track(event);
    const data = JSON.parse(event.data);
    ticks += 1;
    price.textContent = String(data.price);
    count.textContent = String(ticks);
    push(log, new Date().toLocaleTimeString() + ' · event ' + event.lastEventId + ': price ' + data.price);
  });

  source.addEventListener('notice', (event) => {
    track(event);
    push(notices, JSON.parse(event.data).message);
  });

  // The browser reconnects by itself after an error. The page only needs to say what is happening.
  source.onerror = () => {
    status.textContent = everOpened
      ? 'Connection lost. The browser is trying again...'
      : 'Could not connect. Start the server with: node server.mjs';
  };
}

document.querySelector('#pause').addEventListener('click', () => {
  if (!source) return;
  source.close();
  source = null;
  status.textContent = 'Paused.';
});

document.querySelector('#resume').addEventListener('click', () => {
  if (source) return;
  status.textContent = 'Connecting...';
  connect();
});

connect();
