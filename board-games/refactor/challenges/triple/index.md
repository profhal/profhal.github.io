---
layout: refactor-page
title: Triple
permalink: /board-games/refactor/challenges/triple/
---

## Challenge

Construct an algorithm that triples the value of cell A.

## Initial State

Cell A contains a numeric value. The initial values of cells B, C, and D are unspecified.

## Required Final State

- Cell A contains three times its original value.
- Cells B, C, and D may contain any value.

## Example

| Cell | Initial Value | Final Value |
|---|---|---|
| A | 7 | 21 |
| B | — | Any |
| C | — | Any |
| D | — | Any |

## Requirements

The algorithm must work for any initial numeric value of cell A, regardless of the initial values of the other cells.

## Solution

```
COPY A B
ADD A A
ADD B A
```