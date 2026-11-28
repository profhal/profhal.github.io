---
layout: page
title: "Battery Discharge Simulator"
---

**Grading Notes: If your code does not compile, the best grade you can receive is a C. Only use techniques and concepts that have been covered in the book or lectures. Using other concepts or techniques will result in 0 credit.**

Battery-powered equipment often operates in different modes depending on the amount of energy remaining in its battery. As the battery becomes depleted, equipment may reduce its power consumption to extend its operating time.

Write a C++ program that simulates the operation of a battery-powered device until its battery is depleted.

Your program should prompt the user for the following information:

- Battery capacity (watt-hours)

- Normal operating power (watts)

Assume that the battery is initially fully charged.

The device operates in one of three modes, depending on the percentage of battery capacity remaining.

| **Battery Remaining**       | **Operating Mode** | **Power Consumption** |
|-----------------------------|--------------------|-----------------------|
| Greater than 50%            | Normal             | 100% of normal power  |
| Greater than 20%, up to 50% | Power Saving       | 60% of normal power   |
| 20% or less                 | Emergency          | 25% of normal power   |

Simulate the operation of the device in one-hour intervals. At the beginning of each interval:

1.  Calculate the percentage of battery capacity remaining.

2.  Determine the operating mode of the device.

3.  Determine the amount of energy consumed during the interval.

4.  Reduce the remaining battery energy accordingly.

If the amount of energy required during an interval exceeds the amount of energy remaining, consume only the remaining energy.

Continue the simulation until the battery is depleted.

For each interval, display the hour, operating mode, energy consumed, energy remaining, and percentage of battery capacity remaining at the end of the interval.

At the conclusion of the simulation, display the number of hourly intervals during which the device operated and the number of intervals spent in each operating mode.

## Sample Execution

```text
Battery Discharge Simulator

Enter battery capacity (Wh): 100
Enter normal operating power (W): 40

Hour  Mode           Used (Wh)  Left (Wh)  Remaining
---------------------------------------------------
   1  Normal             40.00      60.00     60.00%
   2  Normal             40.00      20.00     20.00%
   3  Emergency          10.00      10.00     10.00%
   4  Emergency          10.00       0.00      0.00%

Simulation Summary
------------------------------
Operating Intervals: 4
Normal:              2
Power Saving:        0
Emergency:           2
```

Your program must use a while loop to control the simulation.

Display all calculated floating-point values to two decimal places. Use meaningful variable names and named constants where appropriate.

You may assume that the user enters valid, positive numerical values.
