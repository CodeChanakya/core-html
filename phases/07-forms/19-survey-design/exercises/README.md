# Exercises · Project 19 · Survey Design

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 1, 3 and 4 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Add a fourth topic checkbox, "Layout", and check that it is sent when ticked.

<details><summary>Hint</summary>

Copy a checkbox label. Give it its own id and value.

</details>

### 2. Beginner

Add a sixth satisfaction option, 0, and say whether it makes sense for this question.

<details><summary>Hint</summary>

Scales often need an anchor on each end. Be consistent about what 1 and 5 mean.

</details>

### 3. Beginner

Make the satisfaction question required, and test submitting without a choice.

<details><summary>Hint</summary>

required on one radio of the group is enough.

</details>

### 4. Intermediate

Pre-select option 3 in the satisfaction group. Is that a good default? Why or why not?

<details><summary>Hint</summary>

The checked attribute. A default nudges the answers, so think about whether you want that.

</details>

### 5. Intermediate

Add a fourth fieldset for contact preferences with two radios: email and phone.

<details><summary>Hint</summary>

Every fieldset needs a legend as its first child.

</details>

### 6. Challenge

Replace the 0 to 10 slider with 11 radios. Compare how each works with a keyboard and a screen reader, and decide which you would ship.

<details><summary>Hint</summary>

A slider supports arrow keys and announces its value. Eleven radios are slower to scan but make "no answer" possible.

</details>

