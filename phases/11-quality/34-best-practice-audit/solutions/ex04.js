// A small page linter. It reads pasted HTML and checks it against twelve of the rules from this course.
// DOMParser builds a document from text without running scripts or loading images, so pasted HTML is safe to inspect.
const source = document.querySelector('#source');
const results = document.querySelector('#results');
const summary = document.querySelector('#summary');

const BAD = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Shop</title>
</head>
<body>
<h1>Shop</h1>
<h1>Welcome</h1>
<h4>Offers</h4>
<img src="a.png">
<a href="x.html">click here</a>
<input type="text" name="q">
<button>Search</button>
<p id="a">One</p>
<p id="a">Two</p>
<p style="color: red">Sale</p>
</body>
</html>`;

const GOOD = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Shop</title>
</head>
<body>
<main>
<h1>Shop</h1>
<h2>Offers</h2>
<img src="a.png" alt="A red kettle">
<a href="x.html">See all kettles</a>
<label for="q">Search</label>
<input type="text" id="q" name="q">
<button type="submit">Search</button>
<p id="a">One</p>
<p id="b">Two</p>
</main>
</body>
</html>`;

/** Fields that need a label. Buttons, hidden and image inputs are named some other way. */
const FIELDS = 'input:not([type="hidden"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]), select, textarea';

/** True if a form field has a name a screen reader can announce. */
function hasLabel(field, doc) {
  if (field.getAttribute('aria-label') || field.getAttribute('aria-labelledby')) return true;
  if (field.closest('label')) return true;
  return field.id !== '' && [...doc.querySelectorAll('label[for]')].some((l) => l.getAttribute('for') === field.id);
}

// Each rule returns a list of problems. An empty list means the rule passes.
const RULES = [
  { id: 'doctype', title: 'Has a doctype', check: (doc) => (doc.doctype && doc.doctype.name === 'html' ? [] : ['no <!DOCTYPE html> at the top']) },
  { id: 'lang', title: 'Declares the language', check: (doc) => (doc.documentElement.getAttribute('lang') ? [] : ['<html> has no lang attribute']) },
  { id: 'title', title: 'Has a title', check: (doc) => (doc.title.trim() ? [] : ['<title> is missing or empty']) },
  { id: 'viewport', title: 'Sets the viewport', check: (doc) => (doc.querySelector('meta[name="viewport"]') ? [] : ['no viewport meta tag']) },
  { id: 'h1', title: 'Has exactly one h1', check: (doc) => { const n = doc.querySelectorAll('h1').length; return n === 1 ? [] : [n + ' h1 elements found']; } },
  {
    id: 'headings', title: 'Does not skip heading levels',
    check: (doc) => {
      const out = [];
      let prev = 0;
      for (const h of doc.querySelectorAll('h1, h2, h3, h4, h5, h6')) {
        const level = Number(h.tagName[1]);
        if (level > prev + 1) out.push('h' + level + ' follows ' + (prev ? 'h' + prev : 'nothing'));
        prev = level;
      }
      return out;
    },
  },
  { id: 'img-alt', title: 'Every image has alt text', check: (doc) => [...doc.querySelectorAll('img:not([alt])')].map(() => '1 image has no alt') },
  {
    id: 'link-text', title: 'Links say where they go',
    check: (doc) => [...doc.querySelectorAll('a[href]')]
      .filter((a) => /^(click here|here|read more|more|link)?$/i.test(a.textContent.trim()) && !a.getAttribute('aria-label'))
      .map((a) => 'link text "' + a.textContent.trim() + '" says nothing'),
  },
  { id: 'labels', title: 'Every field has a label', check: (doc) => [...doc.querySelectorAll(FIELDS)].filter((f) => !hasLabel(f, doc)).map((f) => '1 field has no label') },
  { id: 'button-type', title: 'Every button has a type', check: (doc) => [...doc.querySelectorAll('button:not([type])')].map(() => '1 button has no type') },
  {
    id: 'ids', title: 'Every id is unique',
    check: (doc) => {
      const seen = new Set();
      const out = [];
      for (const el of doc.querySelectorAll('[id]')) {
        if (seen.has(el.id)) out.push('id "' + el.id + '" is used twice');
        seen.add(el.id);
      }
      return out;
    },
  },
  { id: 'inline-style', title: 'No inline styles', check: (doc) => [...doc.querySelectorAll('[style]')].map(() => '1 element has a style attribute') },
  { id: 'main', title: 'Has a main landmark', check: (doc) => (doc.querySelector('main') ? [] : ['no <main> element']) },
];

/** Runs every rule on the pasted text and draws the result. */
function audit() {
  const text = source.value.trim();
  results.replaceChildren();
  if (!text) {
    summary.textContent = 'Paste some HTML first.';
    return;
  }
  const doc = new DOMParser().parseFromString(text, 'text/html');
  let failed = 0;
  for (const rule of RULES) {
    const problems = rule.check(doc, text);
    const item = document.createElement('li');
    item.dataset.rule = rule.id;
    item.dataset.result = problems.length ? 'fail' : 'pass';
    // The result is a word, never only a color or a symbol.
    item.textContent = (problems.length ? 'Fail: ' : 'Pass: ') + rule.title + (problems.length ? ' (' + problems.join('; ') + ')' : '');
    results.append(item);
    if (problems.length) failed += 1;
  }
  summary.textContent = failed + ' of ' + RULES.length + ' checks failed';
}

document.querySelector('#audit').addEventListener('click', audit);
document.querySelector('#load-bad').addEventListener('click', () => { source.value = BAD; audit(); });
document.querySelector('#load-good').addEventListener('click', () => { source.value = GOOD; audit(); });
