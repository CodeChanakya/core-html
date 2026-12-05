# Exercises · Project 25 · Keyboard Lab

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 3, 4 and 5 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Tab through the whole page and write down the order. Then swap two buttons in the HTML and tab again: does the order follow the code?

<details><summary>Hint</summary>

It does. Tab follows the source order, so write the HTML in the order a keyboard user should meet things.

</details>

### 2. Beginner

Add outline: none to :focus-visible, reload and try the page with only the keyboard. Then put it back.

<details><summary>Hint</summary>

You will not be able to tell where you are. That is the failure the rule exists to prevent.

</details>

### 3. Beginner

Add a second skip link, "Skip to focus tools", that jumps straight to that section.

<details><summary>Hint</summary>

Same pattern as the first: an anchor with a class of skip, placed after it, pointing at #tools. Give the two links different positions so they do not overlap when focused.

</details>

### 4. Intermediate

Add a second help panel, "Open tips", with its own button and text. Does the script need to change?

<details><summary>Hint</summary>

No. The script handles every button with data-toggle, each with its own panel and its own Escape.

</details>

### 5. Intermediate

Make the focus ring on the navigation links thicker and a different color, keeping enough contrast with the dark header.

<details><summary>Hint</summary>

Change the header :focus-visible rule. A ring must contrast at least 3 to 1 with what is next to it.

</details>

### 6. Challenge

Open a dialog from a button using showModal(), and explain what the browser does with focus on opening and on closing.

<details><summary>Hint</summary>

Focus moves into the dialog and stays inside it, the page behind becomes inert, Escape closes it, and focus returns to the opening button.

</details>

