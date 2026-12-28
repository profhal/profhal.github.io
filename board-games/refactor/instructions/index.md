---
layout: refactor-page
title: Instructions
subtitle: Instruction vocabulary and semantics
permalink: /board-games/refactor/instructions/
---

## Instruction Cards

Instruction cards represent operations that may be performed by the Refactor machine.

An instruction may require one or more operands. Cell cards are used to identify the cells upon which an instruction operates.

The combination of an instruction card and its associated operands forms a complete instruction.

Instructions are executed sequentially, from left to right.

### Available Cards
The following instructions cards are available and explained in detail.

- [COPY](#copy)<br />
  Copies the value of one cell into another cell.
- [ADD](#add)<br />
  Adds the value of one cell to the value of another cell.


<div class="featured-section" markdown="1">
## COPY

Copies the value of one cell into another cell.

**Operands**

- Source: the cell from which the value is copied.
- Destination: the cell into which the value is copied.

**Behavior**

The value of the destination cell is replaced by the value of the source cell. The value of the source cell remains unchanged.

**Example**

`COPY A B`

The value of cell A is copied into cell B.

| Cell | Before | After |
|---|---:|---:|
| A | 7 | 7 |
| B | 3 | 7 |
| C | 2 | 2 |
| D | 5 | 5 |

COPY does not depend upon the type of value stored in a cell.

</div>


<div class="featured-section" markdown="1">

## ADD

Adds the value of one cell to the value of another cell.

**Operands**

- Source: the cell containing the value to be added.
- Destination: the cell to which the value is added.

**Behavior**

The value of the destination cell is replaced by the sum of the values of the source and destination cells. No other cells are modified.

**Example**

`ADD A B`

The value of cell A is added to the value of cell B.

| Cell | Before | After |
|---|---:|---:|
| A | 7 | 7 |
| B | 3 | 10 |
| C | 2 | 2 |
| D | 5 | 5 |

**Requirements**

Both operands must contain numeric values.

The source and destination may be the same cell. In this case, the value of the cell is doubled.

</div>


<div class="featured-section" markdown="1">

## SUBTRACT

Subtracts the value of one cell from the value of another cell.

**Operands**

- Source: the cell containing the value to be subtracted.
- Destination: the cell from which the value is subtracted.

**Behavior**

The value of the destination cell is replaced by the difference between the destination and source values. No other cells are modified.

**Example**

`SUBTRACT A B`

The value of cell A is subtracted from the value of cell B.

| Cell | Before | After |
|---|---:|---:|
| A | 3 | 3 |
| B | 7 | 4 |
| C | 2 | 2 |
| D | 5 | 5 |

**Requirements**

Both operands must contain numeric values.

The source and destination may be the same cell. In this case, the value of the cell becomes zero.

</div>

<div class="featured-section" markdown="1">

## MULTIPLY

Multiplies the values of two cells.

**Operands**

- Source: the cell containing the multiplier.
- Destination: the cell containing the value to be multiplied.

**Behavior**

The value of the destination cell is replaced by the product of the source and destination values. No other cells are modified.

**Example**

`MULTIPLY A B`

The value of cell B is multiplied by the value of cell A.

| Cell | Before | After |
|---|---:|---:|
| A | 7 | 7 |
| B | 3 | 21 |
| C | 2 | 2 |
| D | 5 | 5 |

**Requirements**

Both operands must contain numeric values.

The source and destination may be the same cell. In this case, the value of the cell is squared.

</div>