#!/usr/bin/env node
/**
 * A tiny server that pushes events to the page. Run it with: node server.mjs
 * Every 200 ms it sends one event. Every fifth one is a "notice", the rest are "tick"s.
 * Events carry an id, so a browser that reconnects can say where it left off.
 */
import { createServer } from 'node:http';

const PORT = Number(process.argv[2]) || 8787;
const INTERVAL = 200;

const server = createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');

  if (url.pathname === '/health') {
    res.writeHead(200, { 'access-control-allow-origin': '*' }).end('ok');
    return;
  }

  if (url.pathname !== '/events') {
    res.writeHead(404).end('Not found');
    return;
  }

  // The headers that make this an event stream. The browser keeps the connection open.
  res.writeHead(200, {
    'content-type': 'text/event-stream',
    'cache-control': 'no-cache',
    connection: 'keep-alive',
    'access-control-allow-origin': '*',
  });

  // Start after the last event the client saw: from a reconnect header or from the address.
  let n = Number(req.headers['last-event-id'] || url.searchParams.get('from') || 0);
  res.write('retry: 1000\n\n'); // if the connection drops, try again after one second

  const timer = setInterval(() => {
    n += 1;
    if (n % 5 === 0) {
      res.write(`id: ${n}\nevent: notice\ndata: ${JSON.stringify({ message: 'Market note #' + n / 5 })}\n\n`);
    } else {
      res.write(`id: ${n}\nevent: tick\ndata: ${JSON.stringify({ price: 100 + n })}\n\n`);
    }
  }, INTERVAL);

  req.on('close', () => clearInterval(timer));
});

server.listen(PORT, () => console.log(`Event server on http://localhost:${PORT}/events (Ctrl+C to stop)`));
