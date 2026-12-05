# Exercises · Project 35 · Encoding Lab

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 3 and 4 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Type the letter a, then é, then €, then 日. How many bytes does each take?

<details><summary>Hint</summary>

1, 2, 3 and 3. UTF-8 uses more bytes for characters further from plain English.

</details>

### 2. Beginner

Type a flag emoji. How many graphemes, code points and bytes?

<details><summary>Hint</summary>

One grapheme, two code points (two regional indicators), and eight bytes.

</details>

### 3. Beginner

Change the heading colour of the count boxes in the CSS.

<details><summary>Hint</summary>

Change the colour of .counts dd. The numbers still read the same.

</details>

### 4. Intermediate

Also escape the apostrophe, so it is safe inside single-quoted attributes.

<details><summary>Hint</summary>

Add .replaceAll("\u0027", "&#39;") to escapeHtml, after the others.

</details>

### 5. Intermediate

Add a row that shows the text read as UTF-16 bytes using a Uint16Array of its units.

<details><summary>Hint</summary>

Build new Uint16Array(text.length), fill it with charCodeAt, and show each as four hex digits.

</details>

### 6. Challenge

Add a button that downloads the text as a file named note.txt, encoded as UTF-8, and test it with an emoji.

<details><summary>Hint</summary>

Make a Blob from the string, create an object URL, and click a temporary link with a download attribute.

</details>

