# Exercises · Project 18 · Registration Form

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 1, 2 and 4 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Change the username limit to 4 to 12 characters in the attributes and in the hint text.

<details><summary>Hint</summary>

Three places: minlength, maxlength and the sentence under the field.

</details>

### 2. Beginner

Make the website field required, and try a value without https.

<details><summary>Hint</summary>

The url type needs a scheme before the rest. Then reload to clear it.

</details>

### 3. Beginner

Add a "Country" text field with autocomplete="country-name" and a label.

<details><summary>Hint</summary>

Copy a field block. The token is on the HTML autocomplete list.

</details>

### 4. Intermediate

Add a postal code field that accepts exactly six digits, with a pattern and a visible rule.

<details><summary>Hint</summary>

pattern="[0-9]{6}", and tell the reader what is expected.

</details>

### 5. Intermediate

Use the title attribute or a hint to explain a pattern failure. Why is a visible hint better than title?

<details><summary>Hint</summary>

title appears only on hover, and not on touch screens.

</details>

### 6. Challenge

Write the error message yourself, in plain words, when the username is wrong, using the Constraint Validation API. Keep it out of this project if you have not met JavaScript.

<details><summary>Hint</summary>

setCustomValidity("...") on the input, and reset it to an empty string when the value is fine.

</details>

