# Break it on purpose · Project 19

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-legend-not-first.html

**A legend after the controls.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <form action="#">
    <fieldset>
      <label><input type="radio" name="a" value="1"> One</label>
      <legend>Pick one</legend>
    </fieldset>
    <button type="submit">Send</button>
  </form>
</body>
</html>
```

legend must come first. Browsers move it, but assistive tools may not read the group name with the options.

**Your turn:** fix the file, then open it again and see the difference.

## 02-bad-input-type.html

**An input type that does not exist.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <form action="#">
    <label for="a">Pick</label>
    <input type="radiobutton" id="a" name="a">
    <button type="submit">Send</button>
  </form>
</body>
</html>
```

An unknown type falls back to text. The author sees a text box where a radio button was meant.

**Your turn:** fix the file, then open it again and see the difference.

## 03-duplicate-id.html

**The same id on two options.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <form action="#">
    <label for="a">One</label><input type="radio" id="a" name="n" value="1">
    <label for="a">Two</label><input type="radio" id="a" name="n" value="2">
    <button type="submit">Send</button>
  </form>
</body>
</html>
```

Both labels point at the first input. Clicking "Two" selects "One", which is the most common copy-and-paste mistake in forms.

**Your turn:** fix the file, then open it again and see the difference.

