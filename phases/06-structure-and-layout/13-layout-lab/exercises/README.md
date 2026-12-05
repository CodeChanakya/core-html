# Exercises · Project 13 · Layout Lab

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 1, 2 and 3 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Float the image to the right instead of the left, and fix its margin.

<details><summary>Hint</summary>

float: right, and swap the margin so the gap is on the left.

</details>

### 2. Beginner

Add a fourth card to the flex row and check all four share one line.

<details><summary>Hint</summary>

Copy a card. flex: 1 gives each an equal share.

</details>

### 3. Beginner

Change the grid to four columns. How many rows are the six cells now?

<details><summary>Hint</summary>

Change the number in repeat(). Two rows, the second one partly empty.

</details>

### 4. Intermediate

Make the flex row stack its items in a column, and explain which axis justify-content now works on.

<details><summary>Hint</summary>

flex-direction: column swaps the main axis.

</details>

### 5. Intermediate

Make the sidebar twice as wide. Which single value do you change?

<details><summary>Hint</summary>

The first value in grid-template-columns.

</details>

### 6. Challenge

Rebuild the card row with grid instead of flexbox, so the three cards stay equal. When would you still pick flexbox?

<details><summary>Hint</summary>

grid-template-columns: repeat(3, 1fr). Flexbox is better when the number of items is unknown.

</details>

