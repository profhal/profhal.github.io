---
layout: refactor-page
title: Broadcast
permalink: /board-games/refactor/challenges/broadcast/
---

## Challenge

Construct an algorithm that copies the original value of cell A into all other cells.

## Initial State

Cell A contains a value. The initial values of cells B, C, and D are unspecified.

## Required Final State

All four cells contain the original value of cell A.

## Example

| Cell | Initial Value | Final Value |
|---|---|---|
| A | 7 | 7 |
| B | — | 7 |
| C | — | 7 |
| D | — | 7 |

## Requirements

The algorithm must work for any initial value of cell A, regardless of the initial values of the other cells.

## Solution

```
COPY A B
COPY A C
COPY A D
```