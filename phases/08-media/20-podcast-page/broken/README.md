# Break it on purpose · Project 20

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-autoplay.html

**Audio that starts by itself.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <audio controls autoplay src="x.mp3"></audio>
</body>
</html>
```

Sound that starts on its own is blocked by most browsers, and it is rude to people who did not ask for it. It also talks over a screen reader. Let the user press play.

**Your turn:** fix the file, then open it again and see the difference.

## 02-fallback-before-source.html

**Fallback text before the sources.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <audio controls>
    <p>Fallback</p>
    <source src="a.mp3" type="audio/mpeg">
  </audio>
</body>
</html>
```

The source elements must come first. After other content, a browser may ignore them.

**Your turn:** fix the file, then open it again and see the difference.

## 03-missing-file.html

**A player that points at a file that is not there.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <audio controls src="missing-episode.mp3"></audio>
</body>
</html>
```

The page looks fine and the player shows, but it is silent. Only a trip to the Network panel in the developer tools reveals the 404.

**Your turn:** fix the file, then open it again and see the difference.

