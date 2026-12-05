# Exercises · Project 40 · Documentation Site

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 3 and 4 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Change the tool name and the three commands to a tool you know. Which pages need to change?

<details><summary>Hint</summary>

All four pages: the title, the h1 and the footer on each, plus the brand in the header.

</details>

### 2. Beginner

Use only the keyboard to get from the Home page to the options table. How many Tab presses does it take, and which would you remove?

<details><summary>Hint</summary>

Skip link, five sidebar stops, then content. The skip link is what lets you avoid the sidebar.

</details>

### 3. Beginner

Change the colour of the current page in the side navigation.

<details><summary>Hint</summary>

Change the background of .side a[aria-current="page"]. Keep white text readable.

</details>

### 4. Intermediate

Add a Quick start code block to the home page with two more commands.

<details><summary>Hint</summary>

Add a pre with tabindex and a code element. Keep each line short, and check it at 320 pixels.

</details>

### 5. Intermediate

Add a fifth page, Glossary, to every sidebar and to the previous and next links.

<details><summary>Hint</summary>

Make the page, add its link to all five navs, and update the pager of Troubleshooting and the new page.

</details>

### 6. Challenge

Make the table of contents on the Usage page follow the reader down the page. What could go wrong on a small screen?

<details><summary>Hint</summary>

position: sticky with top. On a phone it can cover the text, so turn it off below 700 pixels.

</details>

