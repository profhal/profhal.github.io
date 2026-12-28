---
layout: refactor-page
title: Mirror
permalink: /board-games/refactor/challenges/mirror/
---

## Challenge

Construct an algorithm that creates a mirrored arrangement of the original values of cells A and B.

## Initial State

Cells A and B each contain a value. The initial values of cells C and D are unspecified.

## Required Final State

- Cells A and D contain the original value of cell A.
- Cells B and C contain the original value of cell B.

## Example

| Cell | Initial Value | Final Value |
|---|---|---|
| A | 7 | 7 |
| B | 3 | 3 |
| C | — | 3 |
| D | — | 7 |

## Requirements

The algorithm must work for any initial values of cells A and B, regardless of the initial values of cells C and D.

## Solution

```
COPY A D
COPY B C
```