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

- Minimum water consumption rate (liters per minute)

- Maximum water consumption rate (liters per minute)

- Duration of the simulation (minutes)

Initially, the tank is full and the pump is off.

## Simulation

During each minute of the simulation, perform the following operations in order:

1.  Randomly generate the amount of water consumed using the minimum and maximum consumption rates.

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

| **Function**        | **Purpose**                                                                      |
|---------------------|----------------------------------------------------------------------------------|
| generateConsumption | Generate and return a random consumption amount within the specified range.      |
| calculatePercentage | Calculate and return the percentage of the tank's capacity occupied by water.    |
| consumeWater        | Modify the amount of water in the tank and return the actual amount consumed.    |
| addWater            | Modify the amount of water in the tank and return the actual amount added.       |
| updatePumpStatus    | Modify the pump status based on the percentage of water remaining in the tank.   |
| updateStatistics    | Update the cumulative amounts of water consumed and added during the simulation. |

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
Enter minimum consumption (L/min): 15
Enter maximum consumption (L/min): 25
Enter simulation duration (min): 8

Minute  Used (L)  Added (L)  Left (L)  Capacity  Pump
----------------------------------------------------
     1        20          0        80    80.00%   OFF
     2        18          0        62    62.00%   OFF
     3        22          0        40    40.00%   OFF
     4        20         40        60    60.00%    ON
     5        15         40        85    85.00%    ON
     6        20         35       100   100.00%    ON
     7        18          0        82    82.00%   OFF
     8        22          0        60    60.00%   OFF

Simulation Summary
--------------------------------
Total Water Consumed: 155 L
Total Water Added:    115 L
Pump Operating Time:    3 minutes
Final Water Level:     60 L
Final Capacity:        60.00%
```

Use integers to represent quantities of water and floating-point values to represent percentages. Display percentages to two decimal places.

You may assume that the user enters valid, positive integers and that the minimum consumption rate does not exceed the maximum consumption rate.

Seed the random number generator once at the beginning of the program. Your results will likely differ from those shown in the sample execution.

Use meaningful variable names and named constants where appropriate.
