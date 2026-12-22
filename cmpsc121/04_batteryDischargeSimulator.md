---
layout: page
title: "Battery Discharge Simulator"
---

**Grading Notes: If your code does not compile, the best grade you can receive is a C. Only use techniques and concepts that have been covered in the book or lectures. Using other concepts or techniques will result in 0 credit.**

Battery-powered equipment often operates in different modes depending on the amount of energy remaining in its battery. As the battery becomes depleted, equipment may reduce its power consumption to extend its operating time. Additionally, a battery may develop an internal fault that causes it to discharge more rapidly.

Write a C++ program that simulates the operation of a battery-powered device until its battery is depleted.

Your program should prompt the user for the following information:

- Battery capacity (watt-hours)
- Normal operating power (watts)

Assume that the battery is initially fully charged and operating without a fault.

## Operating Modes

The device operates in one of three modes, depending on the percentage of battery capacity remaining.

| **Battery Remaining** | **Operating Mode** | **Power Consumption** |
|---|---|---|
| Greater than 50% | Normal | 100% of normal power |
| Greater than 20%, up to 50% | Power Saving | 60% of normal power |
| 20% or less | Emergency | 25% of normal power |

## Simulating a Battery Fault

At the beginning of each hourly interval, if the battery has not already developed a fault, there is a 5% probability that a fault will occur.

To determine whether a fault occurs, generate a random integer between 1 and 100, inclusive. If the generated value is less than or equal to 5, the battery develops a fault.

Once a fault occurs, the battery consumes 20% more energy than would otherwise be required by the current operating mode.

For example, if the device would normally consume 40 watt-hours during an interval, a faulty battery would consume 48 watt-hours.

The fault persists for the remainder of the simulation, regardless of the operating mode of the device. Once a fault has occurred, it is no longer necessary to generate random numbers.

## Simulating Battery Operation

Simulate the operation of the device in one-hour intervals. During each interval:

1. Calculate the percentage of battery capacity remaining.
2. Determine the operating mode of the device.
3. If the battery has not already developed a fault, determine whether a fault occurs.
4. Determine the amount of energy consumed based on the operating mode.
5. If the battery is faulty, increase the amount of energy consumed by 20%.
6. Reduce the remaining battery energy accordingly.

If the amount of energy required during an interval exceeds the amount of energy remaining, consume only the remaining energy.

Continue the simulation until the battery is depleted.

For each interval, display:

- Hour
- Operating mode
- Battery condition (Healthy or Faulty)
- Energy consumed
- Energy remaining
- Percentage of battery capacity remaining at the end of the interval

## Simulation Summary

At the conclusion of the simulation, display:

- Number of hourly intervals during which the device operated
- Number of intervals spent in Normal mode
- Number of intervals spent in Power Saving mode
- Number of intervals spent in Emergency mode
- Whether a battery fault occurred
- Hour in which the fault occurred, if applicable
- Number of intervals during which the battery was faulty

## Sample Execution

```
Battery Discharge Simulator

Enter battery capacity (Wh): 200
Enter normal operating power (W): 40

Hour  Mode           Condition  Used (Wh)  Left (Wh)  Remaining
---------------------------------------------------------------
   1  Normal         Healthy        40.00     160.00     80.00%
   2  Normal         Healthy        40.00     120.00     60.00%
   3  Normal         Faulty         48.00      72.00     36.00%
   4  Power Saving   Faulty         28.80      43.20     21.60%
   5  Power Saving   Faulty         28.80      14.40      7.20%
   6  Emergency      Faulty         12.00       2.40      1.20%
   7  Emergency      Faulty          2.40       0.00      0.00%

Simulation Summary
------------------------------
Operating Intervals: 7
Normal:              3
Power Saving:        2
Emergency:           2

Battery Fault:       Yes
Fault Occurred:      Hour 3
Faulty Intervals:    5
```

## Programming Requirements

Your program must use a `while` loop to control the simulation and `rand()` to determine whether a battery fault occurs. Seed the random number generator once at the beginning of the program using `srand()`.

Use a Boolean variable to maintain the condition of the battery throughout the simulation.

Display all calculated floating-point values to two decimal places. Use meaningful variable names and named constants where appropriate.

You may assume that the user enters valid, positive numerical values.

Your results may differ from those shown in the sample execution because the occurrence of a battery fault is randomly determined. It is possible for the battery to be depleted without ever developing a fault.

The probability of a fault and the additional energy consumption are simplified assumptions used for the purposes of this simulation.