# Exercises · Project 11 · Button Kit

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 1, 2 and 4 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Add a "Save" button with the primary look.

<details><summary>Hint</summary>

Copy a primary button and change the text. Keep type="button".

</details>

### 2. Beginner

Make the danger button turn darker on hover, without changing the others.

<details><summary>Hint</summary>

Add a .danger:hover rule with a darker background-color.

</details>

### 3. Beginner

Change the focus ring color to dark blue and check it is still easy to see.

<details><summary>Hint</summary>

Edit the outline color in .btn:focus-visible.

</details>

### 4. Intermediate

Add an icon button with a plus sign and a proper accessible name.

<details><summary>Hint</summary>

The sign can be the character +. The name goes in aria-label.

</details>

### 5. Intermediate

Add a "Link button" that goes to a second page, and explain why it is an a, not a button.

<details><summary>Hint</summary>

It goes somewhere, so it is a link. Style it with the .btn class.

</details>

### 6. Challenge

Make the Mute button show its state: when aria-pressed is true it has a dark background. Use an attribute selector.

<details><summary>Hint</summary>

The selector is .btn[aria-pressed="true"]. Flip the attribute by hand in developer tools to test.

</details>

