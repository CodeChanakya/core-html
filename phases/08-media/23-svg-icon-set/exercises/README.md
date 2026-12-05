# Exercises · Project 23 · SVG Icon Set

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 1, 3 and 4 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Change the color of every icon in the grid by changing one CSS value.

<details><summary>Hint</summary>

The icons use currentColor, so change the color of .grid li.

</details>

### 2. Beginner

Make the star icon filled in when you hover a button that contains it.

<details><summary>Hint</summary>

.btn:hover .icon { fill: currentColor; }

</details>

### 3. Beginner

Add a ninth icon, a plus sign, to the sprite and the grid.

<details><summary>Hint</summary>

A plus is two lines: M12 5 V19 and M5 12 H19. Add a symbol and a list item.

</details>

### 4. Intermediate

Add a medium size between small and large, and show all four in the size row.

<details><summary>Hint</summary>

Copy a rule, name it .medium, give it 32px.

</details>

### 5. Intermediate

Move the symbols into a file called icons.svg and reference them as icons.svg#i-home. Why does it only work through a local web server such as python3 -m http.server?

<details><summary>Hint</summary>

Browsers block use references to other files from file://, the same origin rule as caption tracks in project 21.

</details>

### 6. Challenge

Make the heart draw itself on hover with stroke-dasharray, and switch the animation off for people who ask for reduced motion.

<details><summary>Hint</summary>

Animate stroke-dashoffset and wrap the animation in a prefers-reduced-motion: no-preference media query.

</details>

