# Exercises · Project 09 · Timetable and Price Table

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 1, 3 and 5 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Add a 12:30 row to the timetable with a different session in each room.

<details><summary>Hint</summary>

A row needs a th with scope="row" and two td cells.

</details>

### 2. Beginner

Add a "Room C" column to the timetable.

<details><summary>Hint</summary>

Every row needs one more cell, including the break row. Its colspan changes from 2 to 3.

</details>

### 3. Beginner

Add a third ticket type, "Early bird", between Student and Standard.

<details><summary>Hint</summary>

The rowspan on "Lunch and notes" must grow to cover all three rows.

</details>

### 4. Intermediate

Make the timetable's Room A column 50% wider, using the col element and a width.

<details><summary>Hint</summary>

colgroup and col sit between caption and thead.

</details>

### 5. Intermediate

Right-align the numbers in the price column so the digits line up.

<details><summary>Hint</summary>

Give the cells a class and use text-align: right in the CSS.

</details>

### 6. Challenge

Rebuild the timetable with the days as columns and the times as rows, for a whole week. Check that every header cell still has its scope.

<details><summary>Hint</summary>

The caption still names the table. Every cell must be reachable from a column header and a row header.

</details>

