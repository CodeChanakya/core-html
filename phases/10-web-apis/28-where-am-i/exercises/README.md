# Exercises · Project 28 · Where Am I

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 3 and 4 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Press Find me in your own browser and allow it. How accurate is it on a laptop compared with a phone?

<details><summary>Hint</summary>

A laptop usually uses Wi-Fi and gives hundreds of metres. A phone with GPS can give about ten.

</details>

### 2. Beginner

Press Find me again and this time block the permission. Find where the browser keeps the setting, and change it back.

<details><summary>Hint</summary>

Click the icon next to the address in the address bar.

</details>

### 3. Beginner

Change the landmark to a place you know, and check the distance against a map.

<details><summary>Hint</summary>

Edit the three values in LANDMARK. Latitude comes first, then longitude.

</details>

### 4. Intermediate

Show the accuracy as a rounded number of metres below 1000, and as kilometres with one decimal above.

<details><summary>Hint</summary>

if (accuracy >= 1000) use toFixed(1) and " km".

</details>

### 5. Intermediate

Add a link that opens the position on a map, built from the latitude and the longitude.

<details><summary>Hint</summary>

Build the href in the script: https://www.openstreetmap.org/?mlat=LAT&mlon=LON.

</details>

### 6. Challenge

Keep a list of the last five positions while tracking, newest first, with the time of each.

<details><summary>Hint</summary>

Push into an array, keep the last five with slice(-5), and write them into an ol.

</details>

