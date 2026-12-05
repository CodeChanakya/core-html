# Exercises · Project 16 · Embeds and Dialog

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 1, 2 and 4 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Add a third question to the FAQ.

<details><summary>Hint</summary>

Copy a details block. Only one of them should have open.

</details>

### 2. Beginner

Change the dialog text so it asks about something else, and keep the buttons clear.

<details><summary>Hint</summary>

Buttons should say what they do: "Delete", not "OK".

</details>

### 3. Beginner

Make the iframe 100% wide, and check there is no horizontal scroll at 390px.

<details><summary>Hint</summary>

width="100%" is fine, or leave the attribute and let max-width do it.

</details>

### 4. Intermediate

Make all details close when another opens, using the name attribute.

<details><summary>Hint</summary>

Give both details name="faq". Browsers make them an exclusive group.

</details>

### 5. Intermediate

Style the dialog backdrop in a different color, and make the Cancel button the one that has focus first.

<details><summary>Hint</summary>

Add autofocus to the button that should start with focus.

</details>

### 6. Challenge

Change the sandbox to allow scripts and add a script to embed.html that changes its heading. Why is allow-scripts together with allow-same-origin a risk?

<details><summary>Hint</summary>

With both, the embedded page can remove its own sandbox.

</details>

