# Exercises · Project 31 · Notes with Storage

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 2, 3 and 4 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Open the browser dev tools, find the Application or Storage panel, and look at what this page has saved. Edit a value by hand and reload.

<details><summary>Hint</summary>

Look under Local Storage for the key core-html-notes. The page survives a broken value because of the try and catch.

</details>

### 2. Beginner

Limit a note to 200 characters and tell the user how many remain.

<details><summary>Hint</summary>

maxlength on the textarea limits it. The count needs a few lines of script or a note under the field.

</details>

### 3. Beginner

Change the look of the Delete buttons so they are easier to tell apart from the Save button.

<details><summary>Hint</summary>

CSS only. Keep the focus outline.

</details>

### 4. Intermediate

Show the newest note first.

<details><summary>Hint</summary>

unshift instead of push, or reverse the list when rendering.

</details>

### 5. Intermediate

Store the time each note was saved and show it beside the text.

<details><summary>Hint</summary>

Add at: Date.now() to the object and format it with toLocaleString().

</details>

### 6. Challenge

Open the page in two tabs. Add a note in one, and make the other list update at once using the storage event.

<details><summary>Hint</summary>

window.addEventListener("storage", render). The event fires in the other tabs, not in the one that made the change.

</details>

