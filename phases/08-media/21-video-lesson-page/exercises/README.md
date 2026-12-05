# Exercises · Project 21 · Video Lesson Page

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 1, 2 and 5 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Change the video so it has no poster. What do you see before pressing play?

<details><summary>Hint</summary>

Remove the poster attribute. Compare in the browser, then put it back.

</details>

### 2. Beginner

Add muted to the video. Why is muted a common partner of autoplay?

<details><summary>Hint</summary>

Browsers allow muted autoplay but block autoplay with sound.

</details>

### 3. Beginner

Change the first caption line to something clearer, and reload.

<details><summary>Hint</summary>

Edit captions.vtt, not the page, and keep the time range.

</details>

### 4. Intermediate

Add a fourth cue to the captions file for 05.000 to 06.000.

<details><summary>Hint</summary>

Cues are separated by a blank line.

</details>

### 5. Intermediate

Make the video responsive to 100% of its container with the right aspect ratio, using aspect-ratio instead of the height attribute.

<details><summary>Hint</summary>

video { width: 100%; aspect-ratio: 16 / 9; }

</details>

### 6. Challenge

Add a second track with kind="descriptions" or a second language, and find where the browser lists it.

<details><summary>Hint</summary>

Each track needs its own srclang and label. Only one may have default.

</details>

