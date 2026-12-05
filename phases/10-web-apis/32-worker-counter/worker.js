// Runs in its own thread. It cannot touch the page: it can only receive a message and send one back.
importScripts('primes.js');

self.onmessage = (event) => {
  const limit = event.data;
  self.postMessage({ limit, count: countPrimes(limit) });
};
