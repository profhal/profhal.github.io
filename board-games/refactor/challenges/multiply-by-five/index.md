---
layout: refactor-page
title: Multiply by Five
permalink: /board-games/refactor/challenges/multiply-by-five/
---

## Challenge

Construct an algorithm that multiplies the value of cell A by five.

## Initial State

Cell A contains a numeric value. The initial values of cells B, C, and D are unspecified.

## Required Final State

- Cell A contains five times its original value.
- Cells B, C, and D may contain any value.

## Example

| Cell | Initial Value | Final Value |
|---|---|---|
| A | 7 | 35 |
| B | — | Any |
| C | — | Any |
| D | — | Any |

## Requirements

The algorithm must work for any initial numeric value of cell A, regardless of the initial values of the other cells.

## Solution

```
COPY A B
ADD A A
ADD A A
ADD B A
```