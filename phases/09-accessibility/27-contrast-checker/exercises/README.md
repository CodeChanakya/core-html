# Exercises · Project 27 · Contrast Checker

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 1, 2 and 3 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Add a fourth preset, white on red, and check what the page says about it.

<details><summary>Hint</summary>

Copy a preset button and change data-fg and data-bg. The script handles every button with data-fg.

</details>

### 2. Beginner

Make the page start with a dark theme pair: light text on a very dark blue.

<details><summary>Hint</summary>

Change the value on both text inputs and both color pickers, and the starting text in the output.

</details>

### 3. Beginner

Make the preview text large and bold. WCAG counts 24 px, or 18.66 px if bold, as large text. Which row of the table now matters most?

<details><summary>Hint</summary>

font-size and font-weight in the .preview rule. The AA large text row, 3 to 1.

</details>

### 4. Intermediate

Start from #aaaaaa on white and find the lightest gray that still passes AA for normal text.

<details><summary>Hint</summary>

Darken one step at a time. The answer is #767676, at 4.54 to 1.

</details>

### 5. Intermediate

Add a checkmark or a cross in front of each Pass and Fail, so the result does not depend on the words being read alone.

<details><summary>Hint</summary>

Write the symbol with the same script that writes the word, and mark it aria-hidden so it is not read twice.

</details>

### 6. Challenge

Test your own site or brand: which of its text and button color pairs fail AA, and what is the closest color that passes?

<details><summary>Hint</summary>

Keep the hue and change the lightness only. Check the new color against every background it is used on.

</details>

