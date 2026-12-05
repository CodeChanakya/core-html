# Exercises · Project 30 · Popover Help

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 2, 3 and 4 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Open a help bubble, then press Escape. Where does keyboard focus go? Open the other one: what happens to the first?

<details><summary>Hint</summary>

Focus returns to the button that opened it. With auto popovers, opening one closes the other.

</details>

### 2. Beginner

Add a third help bubble that explains the word "browser".

<details><summary>Hint</summary>

Copy a button and a div. Match the id and the popovertarget.

</details>

### 3. Beginner

Change the border color and the corner radius of the bubbles.

<details><summary>Hint</summary>

They are all [popover] rules in the CSS.

</details>

### 4. Intermediate

Turn the first help bubble into a manual one, and give it a Close button. What changes about Escape?

<details><summary>Hint</summary>

Add popover="manual" and a button with popovertargetaction="hide". Escape then does nothing.

</details>

### 5. Intermediate

Make the notice open and close with the same button, using popovertargetaction="toggle".

<details><summary>Hint</summary>

toggle is the default, so removing popovertargetaction does the same thing.

</details>

### 6. Challenge

Give the popovers a small arrow that points at their button, using CSS anchor positioning. Look up anchor-name and position-anchor.

<details><summary>Hint</summary>

Give each button an anchor-name and each popover a position-anchor. Check the browser support first.

</details>

