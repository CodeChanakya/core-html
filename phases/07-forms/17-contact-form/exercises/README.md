# Exercises · Project 17 · Contact Form

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 1, 3 and 4 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Add an optional "Phone number" field using type="tel", with a label and autocomplete.

<details><summary>Hint</summary>

Copy a field block. tel opens the number pad on a phone. Do not add required.

</details>

### 2. Beginner

Add a fourth topic to the menu and check its value appears on the echo page.

<details><summary>Hint</summary>

Give the option a value that is short and has no spaces.

</details>

### 3. Beginner

Make the topic menu start on a blank "Choose a topic" option that cannot be submitted.

<details><summary>Hint</summary>

An option with value="" and the required attribute on the select.

</details>

### 4. Intermediate

Limit the message to 500 characters, and tell the reader.

<details><summary>Hint</summary>

maxlength on the textarea, and a hint connected with aria-describedby.

</details>

### 5. Intermediate

Click each label and confirm the matching field takes focus. Then break one for/id pair on purpose and see what happens.

<details><summary>Hint</summary>

If for and id differ by a letter, the click does nothing and a screen reader loses the name.

</details>

### 6. Challenge

Rebuild the form with placeholders instead of labels. List what is wrong, and explain why a placeholder is not a label.

<details><summary>Hint</summary>

A placeholder vanishes when you type, has weak contrast and is not reliably announced.

</details>

