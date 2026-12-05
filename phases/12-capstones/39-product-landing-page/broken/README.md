# Break it on purpose · Project 39

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-hero-image-without-alt.html

**A hero picture with no alt.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <h1>Notes that open instantly.</h1>
  <img src="hero-narrow.svg" width="320" height="220">
</body>
</html>
```

The attribute is missing entirely. The picture shows what the product looks like, so a screen reader user needs a description of it.

**Your turn:** fix the file, then open it again and see the difference.

## 02-duplicate-plan-id.html

**Two plans with the same id.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <h1>Pricing</h1>
  <article id="plan"><h2>Free</h2></article>
  <article id="plan"><h2>Plus</h2></article>
</body>
</html>
```

A link to #plan goes to the first one. The Plus plan can never be linked to, and scripts find only one of them.

**Your turn:** fix the file, then open it again and see the difference.

## 03-skipped-heading.html

**Plan names two levels below the section.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <h1>Notes that open instantly.</h1>
  <h3>Free</h3>
</body>
</html>
```

The headings jump from 1 to 3. A screen reader user who navigates by heading hears that a level is missing.

**Your turn:** fix the file, then open it again and see the difference.

