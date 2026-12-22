---
layout: page
title: "Manufacturing Quality Control Simulator"
---

**Grading Notes: If your code does not compile, the best grade you can receive is a C. Only use techniques and concepts that have been covered in the book or lectures. Using other concepts or techniques will result in 0 credit.**

In manufacturing, components must be produced within specified tolerances. Even when manufacturing equipment is operating properly, small variations in the dimensions of individual components are expected.

Write a C++ program that simulates the production and quality inspection of several batches of manufactured components.

Your program should prompt the user for the following information:

- Number of batches to manufacture
  - This is how many times to execute the manufacturing simulation.

- Number of components per batch
  - This is how many components each simulation should create.

- Target component length (millimeters)
  - The ideal length of the component.

- Standard Deviation (millimeters)
  - The standard deviation of the machine. The smaller the standard deviation, the closer together all measurements will be. Higher precision machines have smaller standard deviations.

- Acceptable tolerance (millimeters)
  - The most the length of a component can differ from the target.

### Simulating Variability

To simulate manufacturing variability, we will use random numbers, but in a different way. So far, we have been using a uniform distribution of numbers. That is, when we call `rand()`, every number it can generate is as likely to appear as any other. However, manufacturing defects don't occur uniformly: larger defects are more unlikely than smaller ones. To handle this, we will use a normal distribution where we set an mean and a standard deviation. The more standard deviations away from the mean a value is, the less likely it is to occur.

First, we need to change the way we produce random numbers. We will now use elements from the C++ library, `<random>`. To start, we need to create the random number generator:

```cpp
#include <random>

int main() {

    random_device rd;
    mt19937 generator(rd);

    . . .
}
```

The `random_device` object is supposed to provide non-deterministic random numbers, usually via the operating system. However, this is implementation depenedent and can be a bit slow. So, we use it as a seed for a psuedorandom number generator. We are using `mt19937`. The `mt` part stands for Mersenne Twister, the underlying algorithm, and the 19937 refers to the the exponent in the expression $2^{19937} - 1$, a prime number (specifically, a Mersenne prime, a prime number of the form $2^x - 1$).

Now that we have a generator, we want to constrain the numbers we produce. First, we will look at a uniform distribution for generating a value from a standard 6-sided die.

```cpp
#include <random>

int main() {

    random_device rd;
    mt19937 generator(rd);

    uniform_int_distribution<int> die(1, 6);

    int face = die(generator);

    . . .
}
```

This would be how we replace an implementation with `srand()` and `rand()`.

For a normal distribution, we replace the line where we establish the uniform distribution:

```cpp
#include <random>

int main() {

    double mean = 25.0;
    double std = 0.03;

    random_device rd;
    mt19937 generator(rd);

    normal_distribution<double> length(mean, std);

    double rodLength = length(generator);

    . . .
}
```
Then, `rodLength` will get a random number centered around 25.0. You can use a mean of 25.0 and a standard deviation of 0.03 for the assignment.


### Classifying Component Condition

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
Enter standard deviation (mm): 0.03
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

Your program must use nested for loops to simulate the manufacturing process.

Display all floating-point values to two decimal places. Use meaningful variable names and named constants where appropriate.

You may assume that the user enters valid, positive values. Your results will likely differ from those shown in the sample execution because component lengths are randomly generated.
