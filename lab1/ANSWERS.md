# Lab 1 — Think Answers

## Exercise 1 — Strings
The value of `e` is still `" A@B.org "`. Strings are immutable, and `cleanEmail` returns a new string without changing `e`.

## Exercise 2 — Conditionals and Loops
If `grade >= 10` is checked first, `letter(17)` returns `"D"` instead of `"A"`. The conditions must be checked from the highest grade to the lowest grade.

## Exercise 3 — Arrays of Objects
The spread syntax creates a new object while keeping the original product unchanged. Directly assigning `product.price = newPrice` would also change `products[0].price`.

## Exercise 4 — Selecting and Changing Elements
`querySelector("title")` selects the `<title>` element in the HTML `<head>`, so the browser tab title changes instead of the heading. `#title` selects the `<h1>` with `id="title"`.

## Exercise 5 — Creating Elements From Data
The sixth meal appears automatically, and the total becomes six; the vegetarian count also changes if the new meal is vegetarian. Building the page from data makes updates easier without editing the HTML.

## Exercise 6 — Click, Input, Focus, and Blur
`addOne()` runs immediately instead of waiting for a click, and its return value is passed to `addEventListener`. Writing `addOne` without parentheses passes the function as the click handler.

## Exercise 7 — A Form
Without `event.preventDefault()`, submitting the form makes the browser reload or navigate the page. The dynamically added guest list is lost because it is not stored anywhere.
