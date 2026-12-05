# Exercises · Project 10 · Block vs Inline Lab

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 1, 4 and 5 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Add a fourth block and a fourth pill. Check that blocks stack and pills stay in the line.

<details><summary>Hint</summary>

Copy one of each. No CSS change is needed.

</details>

### 2. Beginner

Give .pill a width of 200px and see that nothing changes. Then say why.

<details><summary>Hint</summary>

Inline elements ignore width and height. Remove the rule afterwards.

</details>

### 3. Beginner

Change the chip width to 150px and check that three chips still fit on one line.

<details><summary>Hint</summary>

The container is about 44rem wide. Add the three widths, the borders and the gaps.

</details>

### 4. Intermediate

Make every box on the page use border-box with a single rule, using the universal selector.

<details><summary>Hint</summary>

The universal selector is an asterisk. Many projects start their style sheet with it.

</details>

### 5. Intermediate

Turn the three blocks into a row without changing the HTML, using only display.

<details><summary>Hint</summary>

inline-block on .block makes them sit in a line. They will shrink to fit their text.

</details>

### 6. Challenge

Put a 20px margin above and below two neighbouring blocks. Measure the gap between them and explain why it is 20, not 40.

<details><summary>Hint</summary>

Vertical margins between blocks collapse into the larger of the two.

</details>

