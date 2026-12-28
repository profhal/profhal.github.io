---
layout: refactor-page
title: Difference of Squares
permalink: /board-games/refactor/challenges/difference-of-squares/
---

## Challenge

Construct an algorithm that computes the difference between the squares of the original values of cells A and B.

## Initial State

Cells A and B each contain a numeric value. The initial values of cells C and D are unspecified.

## Required Final State

- Cells A and B retain their original values.
- Cell C contains the square of the original value of cell A minus the square of the original value of cell B.
- Cell D may contain any value.

## Example

| Cell | Initial Value | Final Value |
|---|---|---|
| A | 7 | 7 |
| B | 3 | 3 |
| C | — | 40 |
| D | — | Any |

## Requirements

The algorithm must work for any initial numeric values of cells A and B, regardless of the initial values of cells C and D.

## Solution

```
COPY A C
COPY B D
MULTIPLY C C
MULTIPLY D D
SUBTRACT D C
```

## Alternative Solution

```
COPY A C
COPY A D
ADD B C
SUBTRACT B D
MULTIPLY D C
```