# Break it on purpose · Project 26

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-role-the-element-already-has.html

**A button given the role button.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <button type="button" role="button">Save</button>
</body>
</html>
```

The element already has that role. ARIA that repeats the native meaning adds noise and, in other cases, can override it. Use a role only when no native element fits.

**Your turn:** fix the file, then open it again and see the difference.

## 02-label-on-a-plain-div.html

**aria-label on an element with no role.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <div aria-label="Search results">Three results</div>
</body>
</html>
```

A plain div has no role to name, so most screen readers ignore the label. Use a section, a nav or give it a role, or just write the words as visible text.

**Your turn:** fix the file, then open it again and see the difference.

## 03-hidden-parent-focusable-child.html

**A focusable control inside aria-hidden.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <div aria-hidden="true">
    <button type="button">Save</button>
  </div>
</body>
</html>
```

A keyboard user can Tab to a control that assistive technology says is not there. Hide a thing completely, with hidden or display: none, or not at all.

**Your turn:** fix the file, then open it again and see the difference.

