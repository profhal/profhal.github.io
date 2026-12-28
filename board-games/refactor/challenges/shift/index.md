---
layout: refactor-page
title: Shift
permalink: /board-games/refactor/challenges/shift/
---

## Challenge

Construct an algorithm that shifts the values of cells A, B, and C one cell to the right.

## Initial State

Cells A, B, and C each contain a value. The initial value of cell D is unspecified.

## Required Final State

- Cell B contains the original value of cell A.
- Cell C contains the original value of cell B.
- Cell D contains the original value of cell C.
- Cell A may contain any value.

## Example

| Cell | Initial Value | Final Value |
|---|---|---|
| A | 7 | Any |
| B | 3 | 7 |
| C | 5 | 3 |
| D | — | 5 |

## Requirements

The algorithm must work for any initial values of cells A, B, and C, regardless of the initial value of cell D.

## Solution

```
COPY C D
COPY B C
COPY A B
```