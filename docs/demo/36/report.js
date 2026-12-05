// A head report. It reads what this page tells browsers and search engines, and shows each item as a plain fact.
const SELF = document.currentScript.src;
const $ = (id) => document.querySelector('#' + id);

/** Reads the content of a meta tag, or an empty string when it is absent. */
function meta(selector) {
  const tag = document.querySelector(selector);
  return tag ? tag.getAttribute('content') || '' : '';
}

/** Says whether a description is a sensible length for a search result (about 50 to 160 characters). */
function judgeDescription(text) {
  if (text.length === 0) return 'Missing';
  if (text.length < 50) return 'Too short, ' + text.length + ' characters';
  if (text.length > 160) return 'Too long, ' + text.length + ' characters';
  return 'Good, ' + text.length + ' characters';
}

/** Reads the first JSON-LD block and returns its type, or a message when it cannot be read. */
function readJsonLd() {
  const block = document.querySelector('script[type="application/ld+json"]');
  if (!block) return 'None';
  try {
    return JSON.parse(block.textContent)['@type'] || 'No type';
  } catch (error) {
    return 'Not valid JSON';
  }
}

/** Asks the server for a file that sits next to the page, and reports whether it exists. */
async function probe(name, cell) {
  try {
    const response = await fetch(new URL(name, SELF), { method: 'GET' });
    cell.textContent = response.ok ? 'Found (' + response.status + ')' : 'Not found (' + response.status + ')';
  } catch (error) {
    cell.textContent = 'Could not check';
  }
}

/** Fills the report from the current document. */
function report() {
  const images = [...document.images];
  const lazy = images.filter((img) => img.getAttribute('loading') === 'lazy');
  const unsized = images.filter((img) => !img.getAttribute('width') || !img.getAttribute('height'));
  const blocking = document.head.querySelectorAll('script[src]:not([defer]):not([async]):not([type="module"])');

  $('r-title').textContent = document.title.length + ' characters';
  $('r-desc').textContent = judgeDescription(meta('meta[name="description"]'));
  $('r-canonical').textContent = document.querySelector('link[rel="canonical"]') ? 'Set' : 'Missing';
  $('r-og').textContent = document.querySelectorAll('meta[property^="og:"]').length + ' tags';
  $('r-jsonld').textContent = readJsonLd();
  $('r-lazy').textContent = lazy.length + ' of ' + images.length + ' images';
  $('r-unsized').textContent = String(unsized.length);
  $('r-blocking').textContent = String(blocking.length);
  probe('robots.txt', $('r-robots'));
  probe('sitemap.xml', $('r-sitemap'));
}

report();
