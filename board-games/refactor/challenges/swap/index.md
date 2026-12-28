---
layout: refactor-page
title: Swap
permalink: /board-games/refactor/challenges/swap/
---

## Challenge

Construct an algorithm that exchanges the values of cells A and B.

## Initial State

Cells A and B each contain a value. The initial values of cells C and D are unspecified.

## Required Final State

- Cell A contains the original value of cell B.
- Cell B contains the original value of cell A.
- Cells C and D may contain any value.

## Example

| Cell | Initial Value | Final Value |
|---|---|---|
| A | 7 | 3 |
| B | 3 | 7 |
| C | — | Any |
| D | — | Any |

## Requirements

The algorithm must work for any initial values of cells A and B, regardless of the initial values of cells C and D.

## Solution
```
COPY A C
COPY B A
COPY C B
```

