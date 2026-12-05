# Exercises · Project 38 · Event Page

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 3 and 4 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Change the date, venue and name to an event of your own. Which attributes must change besides the text?

<details><summary>Hint</summary>

The datetime attributes on every time element, the title and the description. A date that says one thing in the text and another in datetime is a bug.

</details>

### 2. Beginner

Open each question with the keyboard. Which keys work?

<details><summary>Hint</summary>

Tab to the summary, then Enter or Space. No script is needed.

</details>

### 3. Beginner

Change the table header colour in the CSS and check the white text still reads well.

<details><summary>Hint</summary>

Change the background of thead th. Keep contrast at 4.5 to 1 or better.

</details>

### 4. Intermediate

Add a closing session at 15:30 to the schedule.

<details><summary>Hint</summary>

Add a row to tbody with a th scope="row" containing a time element, then the session and room.

</details>

### 5. Intermediate

Add a text area to the form for dietary needs, with a label and a hint.

<details><summary>Hint</summary>

A label, a textarea named diet, and a short hint tied to it with aria-describedby.

</details>

### 6. Challenge

Make the schedule turn into a stacked list on narrow screens without losing the header relationships.

<details><summary>Hint</summary>

Keep the table markup. Use CSS display changes with data-label attributes and check the result with a screen reader.

</details>

