# Exercises · Project 26 · ARIA Widgets

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 1, 2 and 4 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Add a fourth tab, FAQ, with its own panel. Does the script need to change?

<details><summary>Hint</summary>

Add a button with role="tab" and a panel with role="tabpanel". The script finds tabs by role, so it needs no change.

</details>

### 2. Beginner

Make the selected tab stand out more: a thicker underline in a different color, using only CSS and the aria-selected attribute.

<details><summary>Hint</summary>

Change the [aria-selected="true"] rule. State in the HTML, style in the CSS.

</details>

### 3. Beginner

Open the accessibility panel in your browser dev tools and read how the tabs and the menu appear in the accessibility tree.

<details><summary>Hint</summary>

Look for the roles, the names and the selected and expanded states.

</details>

### 4. Intermediate

Add a fourth menu item, "Share". Check the arrow keys wrap correctly with four items.

<details><summary>Hint</summary>

Copy a li with its button. The script collects all menuitems, so ArrowDown from the last goes to the first.

</details>

### 5. Intermediate

Change the tabs so that arrow keys only move focus, and Enter or Space selects (manual activation). When is that better?

<details><summary>Hint</summary>

Remove selectTab from the arrow-key handler and select on click and on Enter and Space. It is better when showing a panel is slow or expensive.

</details>

### 6. Challenge

Add type-ahead to the menu: pressing the letter D jumps to "Delete". Then say when role="menu" is the wrong choice, and what to use instead.

<details><summary>Hint</summary>

Find the first item whose text starts with the key. Site navigation should be a button that reveals a list of links, with no menu roles at all.

</details>

