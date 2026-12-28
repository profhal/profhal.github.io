---
layout: refactor-page
title: Exchange and Duplicate
permalink: /board-games/refactor/challenges/exchange-and-duplicate/
---

## Challenge

Construct an algorithm that exchanges the values of cells A and B and duplicates the resulting arrangement in cells C and D.

## Initial State

Cells A and B each contain a value. The initial values of cells C and D are unspecified.

## Required Final State

- Cells A and C contain the original value of cell B.
- Cells B and D contain the original value of cell A.

## Example

| Cell | Initial Value | Final Value |
|---|---|---|
| A | 7 | 3 |
| B | 3 | 7 |
| C | — | 3 |
| D | — | 7 |

## Requirements

The algorithm must work for any initial values of cells A and B, regardless of the initial values of cells C and D.

## Solution

```
COPY A D
COPY B C
COPY C A
COPY D B
```