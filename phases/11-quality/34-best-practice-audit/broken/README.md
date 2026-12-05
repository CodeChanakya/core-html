# Break it on purpose · Project 34

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-missing-script.html

**An audit page whose script is missing.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <button type="button" id="audit">Audit</button>
  <script src="missing-audit.js" defer></script>
</body>
</html>
```

The button does nothing and no message appears. A page that checks other pages should be the first to be checked.

**Your turn:** fix the file, then open it again and see the difference.

## 02-textarea-without-label.html

**A textarea with no label.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <textarea id="source" rows="12"></textarea>
</body>
</html>
```

A screen reader announces just "edit text". The audit page itself breaks the rule about labels that it checks.

**Your turn:** fix the file, then open it again and see the difference.

## 03-skipped-heading.html

**An h1 followed by an h3.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <h1>Best-Practice Audit</h1>
  <h3>Result</h3>
</body>
</html>
```

The audit has a rule for exactly this. Screen reader users jump between headings, and a gap suggests a missing section.

**Your turn:** fix the file, then open it again and see the difference.

