# Exercises · Project 20 · Podcast Page

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 2, 4 and 5 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Change preload to none. What changes in the Network panel of the browser dev tools, and what do you lose?

<details><summary>Hint</summary>

With none, the length is unknown until the user presses play, so the chapter buttons cannot jump reliably before that.

</details>

### 2. Beginner

Add a figure around the player with a figcaption that names the episode.

<details><summary>Hint</summary>

figure holds the player, figcaption comes last inside it.

</details>

### 3. Beginner

Write the transcript line for 0:05 yourself. What does the fade sound like in words?

<details><summary>Hint</summary>

Describe, do not just label: "the high note fades out over about a second".

</details>

### 4. Intermediate

Add a fourth chapter button that jumps to 1 second.

<details><summary>Hint</summary>

Copy a li and change the data-time value and the text. No change to the script is needed.

</details>

### 5. Intermediate

Add a loop attribute and check that the player starts again at the end. Then decide if looping suits a podcast.

<details><summary>Hint</summary>

Boolean attribute: loop with no value.

</details>

### 6. Challenge

Make each transcript timestamp a button that jumps the player to that time, reusing the same script.

<details><summary>Hint</summary>

Put data-time on the buttons and make sure the script selects them too. Keep the visible text 0:00, 0:02, 0:04.

</details>

