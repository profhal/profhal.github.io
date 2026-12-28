---
layout: refactor-page
title: Fibonacci
permalink: /board-games/refactor/challenges/fibonacci/
---

## Challenge

Given the first two terms of a Fibonacci-like sequence, construct an algorithm that generates the next two terms.

Each subsequent term is the sum of the two preceding terms.

## Initial State

Cells A and B contain the first two numeric terms of the sequence. The initial values of cells C and D are unspecified.

## Required Final State

- Cells A and B retain their original values.
- Cell C contains the third term of the sequence.
- Cell D contains the fourth term of the sequence.

## Example

| Cell | Initial Value | Final Value |
|---|---|---|
| A | 7 | 7 |
| B | 3 | 3 |
| C | — | 10 |
| D | — | 13 |

## Requirements

The algorithm must work for any initial numeric values of cells A and B, regardless of the initial values of cells C and D.

## Solution

```
COPY A C
ADD B C
COPY B D
ADD C D
```