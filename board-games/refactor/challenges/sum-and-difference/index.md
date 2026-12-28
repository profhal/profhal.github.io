---
layout: refactor-page
title: Sum and Difference
permalink: /board-games/refactor/challenges/sum-and-difference/
---

## Challenge

Construct an algorithm that computes the sum and difference of the original values of cells A and B.

## Initial State

Cells A and B each contain a numeric value. The initial values of cells C and D are unspecified.

## Required Final State

- Cell A contains the sum of the original values of cells A and B.
- Cell B contains the original value of cell A minus the original value of cell B.
- Cells C and D may contain any value.

## Example

| Cell | Initial Value | Final Value |
|---|---|---|
| A | 7 | 10 |
| B | 3 | 4 |
| C | — | Any |
| D | — | Any |

## Requirements

The algorithm must work for any initial numeric values of cells A and B, regardless of the initial values of cells C and D.

## Solution

```
COPY A C
SUBTRACT B C
ADD B A
COPY C B
```