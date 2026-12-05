# Exercises · Project 32 · Worker Counter

Work in a copy of `index.html`. Hints are folded away, so open one only when you are stuck. Solutions for exercises 3 and 4 are in [`solutions/`](../solutions/README.md).

### 1. Beginner

Run the worker version, then the page version, and keep pressing Tap me. What happens to the taps and to the heartbeat in each?

<details><summary>Hint</summary>

In the worker version every tap counts. In the page version the taps wait, then arrive all at once.

</details>

### 2. Beginner

Open the dev tools Performance panel and record the page version. Find the long task.

<details><summary>Hint</summary>

A long red-flagged task on the main thread is exactly what a worker removes.

</details>

### 3. Beginner

Change the default limit to 10 million.

<details><summary>Hint</summary>

Move selected to a different option. Check the numbers with a calculator or the table of primes.

</details>

### 4. Intermediate

Show how long the worker took, measured on the page with performance.now().

<details><summary>Hint</summary>

Take the time before postMessage and again in onmessage, and print the difference.

</details>

### 5. Intermediate

Add a Cancel button that stops a running worker.

<details><summary>Hint</summary>

Keep the worker in a variable outside the click handler, and call terminate() on it.

</details>

### 6. Challenge

Report progress: have the worker send a message every 10 percent, and show a progress bar with the progress element.

<details><summary>Hint</summary>

Post { progress } messages from inside the loop and { done } at the end. The page tells them apart by their shape.

</details>

