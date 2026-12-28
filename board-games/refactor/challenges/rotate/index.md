---
layout: refactor-page
title: Rotate
permalink: /board-games/refactor/challenges/rotate/
---

## Challenge

Construct an algorithm that rotates the values of cells A, B, and C one position to the right.

## Initial State

Cells A, B, and C each contain a value. The initial value of cell D is unspecified.

## Required Final State

- Cell A contains the original value of cell C.
- Cell B contains the original value of cell A.
- Cell C contains the original value of cell B.
- Cell D may contain any value.

## Example

| Cell | Initial Value | Final Value |
|---|---|---|
| A | 7 | 5 |
| B | 3 | 7 |
| C | 5 | 3 |
| D | — | Any |

## Requirements

The algorithm must work for any initial values of cells A, B, and C, regardless of the initial value of cell D.

## Solution

```
COPY C D
COPY B C
COPY A B
COPY D A
```