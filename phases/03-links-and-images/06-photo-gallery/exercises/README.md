# Exercises · Project 06 · Photo Gallery

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 1, 2 and 3 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Write a better alt for the sunrise picture, in one sentence, so someone who cannot see it can picture it.

<details><summary>Hint</summary>

Say what is in it and, if it matters, the mood. Skip "picture of".

</details>

### 2. Beginner

Change the caption of the river picture to "River at midday, looking north".

<details><summary>Hint</summary>

The caption is the text inside figcaption. It does not have to match the alt.

</details>

### 3. Beginner

Add a new figure to the Night group using images/night.svg again, with its own alt and caption.

<details><summary>Hint</summary>

Copy a figure and change src, alt and the caption. The browser loads the same file once.

</details>

### 4. Intermediate

Make each picture a link to its own full-size file, with the link text coming from the image alt.

<details><summary>Hint</summary>

Put the img inside an a element. The alt then becomes the link text for screen readers.

</details>

### 5. Intermediate

Remove the width and height from one image, reload, and watch the text jump as the image arrives. Then put them back.

<details><summary>Hint</summary>

Throttle the network in developer tools to see it more clearly.

</details>

### 6. Challenge

Replace one SVG with a PNG you make yourself, and add a second source for different screen densities using srcset.

<details><summary>Hint</summary>

srcset lists files with a "2x" marker. Browsers pick the best match.

</details>

