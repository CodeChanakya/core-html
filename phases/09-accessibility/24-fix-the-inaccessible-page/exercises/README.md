# Exercises · Project 24 · Fix the Inaccessible Page

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 4, 5 and 6 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Open exercises/start.html in a browser, and write down every problem you can find before you read the hint.

<details><summary>Hint</summary>

There are ten: lang, title, zoom blocked, heading levels, a missing alt (twice, one should be empty), "click here", a placeholder instead of a label, low contrast, a div acting as a button, and no landmarks or skip link.

</details>

### 2. Beginner

Repair a copy of start.html until every problem on your list is fixed, then open it and compare it with index.html.

<details><summary>Hint</summary>

Work down your list one problem at a time and reload after each. Start with the page-level ones: lang, title and zoom.

</details>

### 3. Beginner

Open your repaired page in Chrome, run the Lighthouse accessibility audit from dev tools, and read what it says is left.

<details><summary>Hint</summary>

Lighthouse uses the axe-core engine to find contrast and naming problems.

</details>

### 4. Intermediate

Replace the opening hours list in index.html with a table that has a caption and header cells.

<details><summary>Hint</summary>

th scope="col" for the column headings and th scope="row" for each day.

</details>

### 5. Intermediate

Add a required name field to the newsletter form, with a visible label, a hint tied with aria-describedby and the right autocomplete value.

<details><summary>Hint</summary>

autocomplete="name". Copy the way the email field and its hint are written.

</details>

### 6. Challenge

Add a short French greeting to the page and mark it so a screen reader switches voice.

<details><summary>Hint</summary>

lang="fr" on the element that holds the French text, such as a p or a span.

</details>

