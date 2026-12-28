---
layout: refactor-page
title: Running Total
permalink: /board-games/refactor/challenges/running-total/
---

## Challenge

Construct an algorithm that computes the successive cumulative sums of the original values of cells A, B, and C.

## Initial State

Cells A, B, and C each contain a numeric value. The initial value of cell D is unspecified.

## Required Final State

- Cell A retains its original value.
- Cell B contains the sum of the original values of cells A and B.
- Cell C contains the sum of the original values of cells A, B, and C.
- Cell D contains the original value of cell C.

## Example

| Cell | Initial Value | Final Value |
|---|---|---|
| A | 7 | 7 |
| B | 3 | 10 |
| C | 5 | 15 |
| D | — | 5 |

## Requirements

The algorithm must work for any initial numeric values of cells A, B, and C, regardless of the initial value of cell D.

## Solution

```
COPY C D
ADD A B
ADD B C
```