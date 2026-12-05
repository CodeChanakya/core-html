// Shows the difference between heavy work on the page and heavy work in a Web Worker.
const select = document.querySelector('#limit');
const result = document.querySelector('#result');
const status = document.querySelector('#status');
const ticksOut = document.querySelector('#ticks');
const gapOut = document.querySelector('#gap');
const tapsOut = document.querySelector('#taps');
let ticks = 0;
let taps = 0;
let maxGap = 0;
let last = performance.now();

// Find worker.js next to this script, wherever the page is: a relative path would be read from the page's folder.
const WORKER_URL = new URL('../worker.js', document.currentScript.src);

// A heartbeat: it ticks every 100 ms. If the page freezes, the heartbeat stops and the gap grows.
setInterval(() => {
  const now = performance.now();
  maxGap = Math.max(maxGap, now - last);
  last = now;
  ticks += 1;
  ticksOut.textContent = String(ticks);
  gapOut.textContent = String(Math.round(maxGap));
}, 100);

document.querySelector('#tap').addEventListener('click', () => {
  taps += 1;
  tapsOut.textContent = String(taps);
});

document.querySelector('#reset').addEventListener('click', () => {
  ticks = 0; taps = 0; maxGap = 0; last = performance.now();
  ticksOut.textContent = '0'; tapsOut.textContent = '0'; gapOut.textContent = '0';
  result.textContent = '';
  status.textContent = 'Reset.';
});

/** Shows the answer in the page. */
function show(limit, count, started) {
  result.textContent = count + ' primes up to ' + Number(limit).toLocaleString('en') + ' in ' + Math.round(performance.now() - started) + ' ms';
  status.textContent = 'Done.';
}

// Way 1: on the page. The page cannot do anything else until countPrimes returns.
document.querySelector('#run-block').addEventListener('click', () => {
  status.textContent = 'Working on the page. Nothing else can happen now...';
  // Give the browser one frame to show the message before the page freezes.
  const started = performance.now();
  setTimeout(() => show(select.value, countPrimes(Number(select.value)), started), 50);
});

// Way 2: in a worker. The page stays alive and is told when the answer is ready.
document.querySelector('#run-worker').addEventListener('click', () => {
  status.textContent = 'Working in the worker. The page stays free...';
  const started = performance.now();
  const worker = new Worker(WORKER_URL);
  worker.onmessage = (event) => {
    show(event.data.limit, event.data.count, started);
    worker.terminate();
  };
  worker.onerror = () => { status.textContent = 'The worker could not start. Open this page from a web server, such as python3 -m http.server 8080.'; };
  worker.postMessage(Number(select.value));
});
