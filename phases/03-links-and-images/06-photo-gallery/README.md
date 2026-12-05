# 06 · Photo Gallery

**Phase 03 · Links, images and page basics** &nbsp;|&nbsp; **Level:** Beginner &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: img, alt text, width and height, figure and figcaption, Lazy loading &nbsp;|&nbsp; Course material: Topic 15

---

## The problem

Images are the first thing in HTML that is not text, and the first place where an accessible page and an inaccessible one look exactly the same to a sighted visitor. The picture shows; whether it also says something to everyone else is up to the alt attribute.

This gallery has six pictures in three groups, each in a figure with a caption, plus one purely decorative divider. The images are SVG files in this repo, drawn for this course, so the whole project works offline and the load check can verify that every one of them arrives.

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-06.svg"><img alt="Flow of Project 06, Photo Gallery, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-06.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | A museum label: the picture hangs on the wall, and the label next to it tells everyone what they are looking at. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | Width and height as attributes are used by the browser to compute an aspect ratio before the image loads, which avoids layout shift. Layout shift is one of the Core Web Vitals. |

<details>
<summary>Text version of the flow</summary>

1. **Each image has a source file** (Input): src points at the file, with a path worked out from the page. (`src`)
2. **Every image gets a text alternative** (Check): alt describes it for people who cannot see it. Decoration gets an empty alt on purpose. (`alt`)
3. **The size is reserved up front** (Work): width and height tell the browser how much room to keep, so nothing jumps when the file arrives. (`width, height`)
4. **Lazy loading saves a download** (Work): Pictures below the fold are fetched only as the reader scrolls toward them. (`loading="lazy"`)
5. **A captioned gallery** (Result): Six figures in three groups, each with a visible caption. (`figure, figcaption`)

</details>

## Read in this order

| Step | File | What to look for |
|---|---|---|
| 1 | [`index.html`](index.html) | The page. Read it top to bottom; the notes below explain every line. |

## What you will see

<p align="center"><img alt="How the page looks when it first opens" src="preview.png" width="640"></p>

## Run it

Nothing to install. Open `index.html` in any browser: double-click the file, or drag it onto a browser window. Edit it in any text editor, save, and reload the tab.

## The code

**index.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Photo Gallery</title>
</head>
<body>
  <h1>Photo Gallery</h1>
  <p>Six drawings of one place at different times of day. Each picture has a short text description, so people who cannot see it still know what it shows.</p>

  <h2>Morning</h2>
  <figure>
    <img src="images/sunrise.svg" alt="A red sun rising behind two dark purple hills" width="400" height="300" loading="lazy">
    <figcaption>Sunrise</figcaption>
  </figure>
  <figure>
    <img src="images/hills.svg" alt="Rolling green hills under a pale blue sky with a small sun" width="400" height="300" loading="lazy">
    <figcaption>Hills in the morning</figcaption>
  </figure>
  <img src="images/divider.svg" alt="" width="200" height="12">

  <h2>Day</h2>
  <figure>
    <img src="images/river.svg" alt="A blue river winding through a green meadow under a bright sun" width="400" height="300" loading="lazy">
    <figcaption>River at noon</figcaption>
  </figure>
  <figure>
    <img src="images/field.svg" alt="A golden field with four furrows under a blue sky with white clouds" width="400" height="300" loading="lazy">
    <figcaption>Wheat field</figcaption>
  </figure>
  <img src="images/divider.svg" alt="" width="200" height="12">

  <h2>Night</h2>
  <figure>
    <img src="images/dusk.svg" alt="Dark blue mountains against a purple and pink evening sky with a pale moon" width="400" height="300" loading="lazy">
    <figcaption>Dusk in the mountains</figcaption>
  </figure>
  <figure>
    <img src="images/night.svg" alt="A crescent moon and many small stars over a dark hill" width="400" height="300" loading="lazy">
    <figcaption>A clear night</figcaption>
  </figure>
</body>
</html>
```

## What every part does

| Code | What it does |
|---|---|
| `<img src="images/sunrise.svg">` | Draws an image. The src is a path, worked out like a link. img is a void element, so it has no closing tag. |
| `alt="A red sun rising behind..."` | The text alternative. It is shown if the image fails, and read aloud by screen readers. Describe what the picture is for, not "image of". |
| `alt=""` | An empty alt, on the divider, says the image is decoration. Screen readers skip it. Leaving alt out entirely is different: readers then announce the file name. |
| `width="400" height="300"` | The size the image will be drawn at. Giving both lets the browser reserve the space before the file arrives, so the page does not jump around as images load. |
| `loading="lazy"` | Tells the browser it may wait to fetch the image until it is close to the screen. A good default for images below the fold. Do not use it on the first image a visitor sees. |
| `<figure> ... <figcaption>` | A figure groups an image with its caption. figcaption is the visible caption; it is not a replacement for alt, because it is not always a description of what is in the picture. |
| `<h2>Morning</h2>` | Groups the pictures, and gives the page an outline you can jump around by. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 1, 2 and 3 have solutions. Try them first.

## Next

Next: [07 Color Palette Board](../../04-color/07-color-palette-board/README.md) starts Phase 4 and adds your first CSS.
