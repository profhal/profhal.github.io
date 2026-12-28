---
layout: refactor-page
title: Sum
permalink: /board-games/refactor/challenges/sum/
---

## Challenge

Construct an algorithm that computes the sum of the values of cells A and B and stores the result in cell C.

## Initial State

Cells A and B each contain a numeric value. The initial values of cells C and D are unspecified.

## Required Final State

- Cells A and B retain their original values.
- Cell C contains the sum of the original values of cells A and B.
- Cell D may contain any value.

## Example

| Cell | Initial Value | Final Value |
|---|---|---|
| A | 7 | 7 |
| B | 3 | 3 |
| C | — | 10 |
| D | — | Any |

## Requirements

The algorithm must work for any initial numeric values of cells A and B, regardless of the initial values of cells C and D.

## Solution

```
COPY A C
ADD B C
```