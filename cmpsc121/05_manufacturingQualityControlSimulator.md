---
layout: page
title: "Manufacturing Quality Control Simulator"
---

**Grading Notes: If your code does not compile, the best grade you can receive is a C. Only use techniques and concepts that have been covered in the book or lectures. Using other concepts or techniques will result in 0 credit.**

In manufacturing, components must be produced within specified tolerances. Even when manufacturing equipment is operating properly, small variations in the dimensions of individual components are expected.

Write a C++ program that simulates the production and quality inspection of several batches of manufactured components.

Your program should prompt the user for the following information:

- Number of batches to manufacture

- Number of components per batch

- Target component length (millimeters)

- Acceptable tolerance (millimeters)

**Simulating Variability**

To simulate manufacturing variability, generate a random integer between −10 and 10, inclusive, for each component. Divide this value by 100.0 and add it to the target length to obtain the actual component length.

For example, if the target length is 25.00 mm and the randomly generated integer is −7, the actual component length is 24.93 mm.

Classify each component according to the following criteria:

| **Condition**                                               | **Classification** |
|-------------------------------------------------------------|--------------------|
| Length below the acceptable range                           | Undersized         |
| Length within the acceptable range, including its endpoints | Accepted           |
| Length above the acceptable range                           | Oversized          |

The acceptable range extends from the target length minus the tolerance to the target length plus the tolerance.

For each batch, display the length and classification of each manufactured component.

At the conclusion of each batch, display:

- Number of accepted components

- Number of undersized components

- Number of oversized components

- Acceptance rate (percentage)

A batch passes inspection if at least 80% of its components are accepted. Otherwise, the batch fails inspection.

At the conclusion of the simulation, display:

- Total number of components manufactured

- Total number of accepted components

- Overall acceptance rate

- Number of batches that passed inspection

- Number of batches that failed inspection

## Sample Execution

```text
Manufacturing Quality Control Simulator

Enter number of batches: 2
Enter components per batch: 5
Enter target length (mm): 25.00
Enter tolerance (mm): 0.05

Batch 1
------------------------------
Component 1: 25.03 mm  Accepted
Component 2: 24.98 mm  Accepted
Component 3: 25.08 mm  Oversized
Component 4: 25.00 mm  Accepted
Component 5: 24.96 mm  Accepted

Accepted:        4
Undersized:      0
Oversized:       1
Acceptance Rate: 80.00%
Batch Status:    PASS

Batch 2
------------------------------
Component 1: 24.91 mm  Undersized
Component 2: 25.02 mm  Accepted
Component 3: 25.09 mm  Oversized
Component 4: 24.99 mm  Accepted
Component 5: 25.04 mm  Accepted

Accepted:        3
Undersized:      1
Oversized:       1
Acceptance Rate: 60.00%
Batch Status:    FAIL

Manufacturing Summary
------------------------------
Components Manufactured: 10
Components Accepted:      7
Overall Acceptance Rate: 70.00%
Batches Passed:           1
Batches Failed:           1
```

Your program must use nested for loops to simulate the manufacturing process and rand() to generate the variations in component length. Seed the random number generator once at the beginning of the program.

Display all floating-point values to two decimal places. Use meaningful variable names and named constants where appropriate.

You may assume that the user enters valid, positive values. Your results will likely differ from those shown in the sample execution because component lengths are randomly generated.
