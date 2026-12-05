# Exercises · Project 14 · Responsive Landing Page

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 1, 4 and 5 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Add a fourth feature. How does it sit at phone width, and at desktop width?

<details><summary>Hint</summary>

On a phone it stacks. On desktop, three columns leave it alone on the second row.

</details>

### 2. Beginner

Change the breakpoint from 700px to 900px and open the page at 800px wide.

<details><summary>Hint</summary>

Drag the window narrower, or use device mode in developer tools.

</details>

### 3. Beginner

Change the hero background to another dark color, and keep the text readable.

<details><summary>Hint</summary>

Compare the text and the new background with any contrast checker. The ratio must stay at 4.5 to 1 or more.

</details>

### 4. Intermediate

Make the features four columns from 1000px wide, using a second media query.

<details><summary>Hint</summary>

Use min-width: 1000px and repeat(4, 1fr). Add a fourth feature first.

</details>

### 5. Intermediate

Replace the three columns with auto-fit and minmax so the page needs no media query for the features.

<details><summary>Hint</summary>

grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)).

</details>

### 6. Challenge

Make a long link list behave on a phone: wrap the links onto two lines on a phone and keep them on one line on desktop.

<details><summary>Hint</summary>

flex-wrap on .links, and check there is no horizontal scroll at 320px.

</details>

