# Exercises · Project 34 · Best-Practice Audit

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 3 and 4 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Press Load a page with problems and fix the first one in the textarea. Audit again. Did the count go down by one?

<details><summary>Hint</summary>

Add a viewport meta tag to the head. The count falls from 9 to 8.

</details>

### 2. Beginner

Paste a page of your own and see what it says. Which rule fails most often on real pages?

<details><summary>Hint</summary>

Heading order, missing labels and missing alt text are very common.

</details>

### 3. Beginner

Change the colours of the pass and fail edges in the CSS. Keep the words.

<details><summary>Hint</summary>

The words are the real result; the colours are decoration.

</details>

### 4. Intermediate

Add a rule that the page has a main landmark.

<details><summary>Hint</summary>

Add one more object to RULES, with an id, a title and a check that looks for doc.querySelector("main").

</details>

### 5. Intermediate

Add a rule that no image is missing width and height, which causes layout jumps.

<details><summary>Hint</summary>

Select img:not([width]), img:not([height]) and report each. Then see project 36.

</details>

### 6. Challenge

Make the audit report a line number for each problem, not just a count. DOMParser does not give lines, so think about what you can use instead.

<details><summary>Hint</summary>

Search the pasted text for the offending markup with indexOf, and count newlines before it.

</details>

