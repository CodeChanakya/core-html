# Break it on purpose · Project 21

Three pages with one mistake each. Open each one in a browser first and see whether you can tell something is wrong. Then read what is wrong and why it matters.

The pages are small on purpose, so the mistake is easy to find once you know where to look.

## 01-autoplay.html

**Video that plays by itself.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <video controls autoplay src="x.mp4"></video>
</body>
</html>
```

Browsers block autoplay with sound, and people hate it anyway. If a video must start by itself it has to be muted, and still needs a way to stop it.

**Your turn:** fix the file, then open it again and see the difference.

## 02-bad-preload.html

**A preload value that does not exist.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <video controls preload="fast" src="x.mp4"></video>
</body>
</html>
```

preload accepts none, metadata or auto. Anything else is ignored, so the browser falls back to its own choice and you never find out.

**Your turn:** fix the file, then open it again and see the difference.

## 03-missing-captions.html

**A captions file that is not there.**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Broken</title>
</head>
<body>
  <video controls src="x.mp4">
    <track kind="captions" src="missing-captions.vtt" srclang="en" label="English" default>
  </video>
</body>
</html>
```

The page validates and the video plays, but the captions silently never appear. Only the Network panel in the developer tools shows the broken path.

**Your turn:** fix the file, then open it again and see the difference.

