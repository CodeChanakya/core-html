# Exercises · Project 29 · Kanban Board

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 2, 3 and 4 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Drag a card, and while you are dragging, notice what the page does. Which CSS makes that happen?

<details><summary>Hint</summary>

The dragging class on the card makes it faded. The over class on the list shows where you can drop.

</details>

### 2. Beginner

Add a fifth card to the To do column. Do the counts and the buttons need any code change?

<details><summary>Hint</summary>

Copy a li. refresh() runs on load and after each move, so the count and the arrows are right with no change.

</details>

### 3. Beginner

Change the background of the columns to something that suits your own palette.

<details><summary>Hint</summary>

It is the .col rule. Check the card text is still easy to read.

</details>

### 4. Intermediate

Add a fourth column called Review between Doing and Done.

<details><summary>Hint</summary>

Copy a section and give the list a new id. The script finds every .cards list on its own.

</details>

### 5. Intermediate

Drop the card before the one you drop it on, instead of always at the end.

<details><summary>Hint</summary>

In drop, find the card under the pointer with event.target.closest(".card") and use list.insertBefore.

</details>

### 6. Challenge

Save the board in localStorage so cards stay where you put them after a reload. You will meet storage in the next-but-two project.

<details><summary>Hint</summary>

Save an object that maps each card id to its list id, and restore it on load with list.append.

</details>

