# Exercises · Project 36 · Fast and Findable

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 2 and 3 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Open the page and read the table. Which row would you check first if the page felt slow, and which if it did not show in search?

<details><summary>Hint</summary>

Slow: scripts that block and images without a size. Not found: description, canonical, robots.txt and sitemap.xml.

</details>

### 2. Beginner

Change the colour of the table borders in the CSS.

<details><summary>Hint</summary>

Change the border-bottom colour on th and td.

</details>

### 3. Beginner

Shorten the meta description to a few words and reload. What does the report say?

<details><summary>Hint</summary>

Too short, with the character count. Very short descriptions give search engines nothing to show.

</details>

### 4. Intermediate

Remove the width and height from one shelf image. What does the report say, and what happens while the page loads?

<details><summary>Hint</summary>

The row shows 1. The browser cannot reserve space, so the content below jumps when the image arrives.

</details>

### 5. Intermediate

Add a fourth shelf item and give it loading="lazy" with a size.

<details><summary>Hint</summary>

Copy a list item and change the file, alt text and name. The report shows 4 of 5 images.

</details>

### 6. Challenge

Add a row that checks whether every image on the page has a non-empty alt, and show the count of images that do not.

<details><summary>Hint</summary>

Filter document.images for getAttribute("alt") === null, and think about when an empty alt is correct.

</details>

