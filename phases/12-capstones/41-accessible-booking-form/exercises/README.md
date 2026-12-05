# Exercises · Project 41 · Accessible Booking Form

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 3 and 4 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Submit the empty form and listen to it with a screen reader, or read the page aloud yourself. What does the person hear first?

<details><summary>Hint</summary>

The summary: "There is a problem", then the list of errors. That is why focus moves there.

</details>

### 2. Beginner

Use only the keyboard to fill the form. Which controls need arrow keys, and which need Space?

<details><summary>Hint</summary>

Arrow keys choose within the radio group and the select. Space ticks a checkbox. Tab moves between groups.

</details>

### 3. Beginner

Change the error colour in the CSS. What contrast ratio does the red have against the page?

<details><summary>Hint</summary>

Change #a4160e in three places. Aim for at least 4.5 to 1 against white and against the pale red summary.

</details>

### 4. Intermediate

Allow up to 10 guests. Which things must change together?

<details><summary>Hint</summary>

The max attribute, the hint, and the data-error text. The rule and its messages live in the HTML.

</details>

### 5. Intermediate

Make the phone number required when the person ticks a new checkbox, "Call me to confirm".

<details><summary>Hint</summary>

Toggle the required attribute from a change event, and add a data-error to the phone field.

</details>

### 6. Challenge

Add a rule that the date cannot be in the past. Where does the rule belong, and how do you set it without hard-coding a date?

<details><summary>Hint</summary>

Use the min attribute on the date field and set it from today's date in the script, so the rule stays in the HTML and checkValidity reads it.

</details>

