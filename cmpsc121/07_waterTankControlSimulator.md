---
layout: page
title: "Water Tank Control Simulator"
---

**Grading Notes: If your code does not compile, the best grade you can receive is a C. Only use techniques and concepts that have been covered in the book or lectures. Using other concepts or techniques will result in 0 credit.**

Water storage systems often use automated pumps to maintain water levels within an acceptable range. As water is consumed, a control system monitors the amount of water remaining in the tank and determines when to activate or deactivate the pump.

Write a C++ program that simulates an automated water storage system.

Your program should prompt the user for the following information:

- Tank capacity (liters)

- Pump flow rate (liters per minute)

- Mean water consumption rate (liters per minute)

- Standard deviation of water consumption rate (liters per minute)

- Duration of the simulation (minutes)

Initially, the tank is full and the pump is off.

## Simulation

During each minute of the simulation, perform the following operations in order:

1.  Randomly generate (using a normal distribution with the provided inputs) the amount of water consumed using the minimum and maximum consumption rates.

2.  Remove the consumed water from the tank. If there is insufficient water, remove only the available water.

3.  Calculate the percentage of the tank's capacity currently occupied by water.

4.  Update the pump status according to the following rules:

    - If the tank is at or below 25% capacity, turn the pump on.

    - If the tank is at or above 75% capacity, turn the pump off.

    - Otherwise, leave the pump in its current state.

5.  If the pump is on, add water to the tank according to the pump's flow rate. Do not exceed the tank's capacity.

For each minute, display the amount of water consumed, the amount of water added, the amount of water remaining in the tank, the percentage of capacity occupied, and the pump status.

## Function Requirements

Your program must define and use the following functions.

| **Function**         | **Purpose**                                                                      |
|----------------------|----------------------------------------------------------------------------------|
| generateConsumption  | Generate and return a random consumption amount within the specified range.      |
| calculatePercentFull | Calculate and return the percentage of the tank's capacity occupied by water.    |
| consumeWater         | Modify the amount of water in the tank and return the actual amount consumed.    |
| addWater             | Modify the amount of water in the tank and return the actual amount added.       |
| updatePumpStatus     | Modify the pump status based on the percentage of water remaining in the tank.   |

Use pass-by-reference for parameters whose values must be modified by a function. Use pass-by-value for all other parameters.

Represent the pump status using a Boolean variable.

At the conclusion of the simulation, display:

- Total amount of water consumed

- Total amount of water added

- Number of minutes during which the pump operated

- Final amount of water remaining

- Final percentage of tank capacity occupied

## Sample Execution

```text
Water Tank Control Simulator

Enter tank capacity (L): 100
Enter pump flow rate (L/min): 40
Enter mean consumption rate (L/min): 20
Enter standard deviation of flow rate (L/min): 2
Enter simulation duration (min): 16

Minute  Used (L)  Added (L)  Left (L)  Capacity  Pump
----------------------------------------------------
     1     21.02       0.00     78.98     78.98      
     2     22.74       0.00     56.24     56.24   OFF
     3     23.12       0.00     33.12     33.12   OFF
     4     19.22       0.00     13.90     13.90   OFF
     5     24.49      40.00     40.00     40.00    ON
     6     19.96      40.00     60.04     60.04    ON
     7     21.92      40.00     78.12     78.12    ON
     8     20.57      40.00     57.55     57.55   OFF
     9     21.51      40.00     36.04     36.04   OFF
    10     20.64      40.00     15.40     15.40   OFF
    11     23.07      40.00     40.00     40.00    ON
    12     15.57      40.00     64.43     64.43    ON
    13     21.19      40.00     83.24     83.24    ON
    14     19.12      40.00     64.13     64.13   OFF
    15     20.71      40.00     43.42     43.42   OFF
    16     22.94      40.00     20.48     20.48   OFF

Simulation Summary
--------------------------------
Total Water Consumed: 337.77 L
Total Water Added:    240.00 L
Pump Operating Time:  6.00 minutes
Final Water Level:    20.48 L
Final Capacity:       20.48%
```

Display floating-point values to two decimal places.

You may assume that the user enters valid, positive values.

Use meaningful variable names and named constants where appropriate.
