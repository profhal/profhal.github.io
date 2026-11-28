---
layout: page
title: "Daily Temperature Analyzer"
---

**Grading Notes: If your code does not compile, the best grade you can receive is a C. Only use techniques and concepts that have been covered in the book or lectures. Using other concepts or techniques will result in 0 credit.**

Meteorologists collect temperature readings throughout the day to monitor atmospheric conditions and identify temperature trends. Analyzing these readings can reveal information about temperature fluctuations, extreme conditions, and periods of warming and cooling.

Write a C++ program that collects and analyzes 24 hourly temperature readings for a single day.

Your program should allow the user to select one of two methods for collecting temperature readings:

1.  Manually enter the 24 hourly temperature readings.

2.  Randomly generate 24 hourly temperature readings using a minimum and maximum temperature specified by the user.

All temperature readings should be expressed as integer values in degrees Fahrenheit and stored in a single-dimensional array.

## Temperature Analysis

Using the collected temperature readings, determine the following:

- Minimum temperature

- Maximum temperature

- Average temperature

- Temperature range (the difference between the maximum and minimum temperatures)

- Number of readings above the daily average

- Number of readings below the daily average

- Number of readings equal to the daily average

- Number of readings at or below freezing

- Largest temperature change between two consecutive readings

## Hourly Temperature Report

Display each hourly temperature reading along with its difference from the daily average.

Beginning with the second reading, also display the temperature change from the previous hour and classify the change as follows:

| **Condition**                 | **Classification** |
|-------------------------------|--------------------|
| Temperature increased         | Warming            |
| Temperature decreased         | Cooling            |
| Temperature remained the same | Stable             |

The first reading should be classified as N/A because there is no previous reading.

## Function Requirements

Your program must define and use the following functions.

| **Function**           | **Purpose**                                                                                         |
|------------------------|-----------------------------------------------------------------------------------------------------|
| collectTemperatures    | Prompt the user for temperature readings and populate the array.                                    |
| generateTemperatures   | Populate the array with randomly generated temperatures within a specified range.                   |
| findMinimum            | Return the minimum temperature.                                                                     |
| findMaximum            | Return the maximum temperature.                                                                     |
| calculateAverage       | Return the average temperature.                                                                     |
| countRelativeToAverage | Determine the number of readings above, below, and equal to the average using reference parameters. |
| countFreezing          | Return the number of readings at or below freezing.                                                 |
| findLargestChange      | Return the largest absolute temperature change between consecutive readings.                        |
| displayHourlyReport    | Display the hourly temperature report.                                                              |

Functions that process the array without modifying its contents should declare the array parameter as const.

## Sample Execution

The following example illustrates a simulation using randomly generated temperature readings.

```text
Daily Temperature Analyzer
------------------------------
1. Enter temperature readings
2. Generate temperature readings

Enter your selection: 2

Enter minimum temperature (F): 25
Enter maximum temperature (F): 45

Hourly Temperature Report
-----------------------------------------------------
Hour   Temp (F)   From Avg   Change (F)   Trend
-----------------------------------------------------
   0         30      -5.00          N/A   N/A
   1         28      -7.00           -2   Cooling
   2         28      -7.00            0   Stable
   3         26      -9.00           -2   Cooling
   4         25     -10.00           -1   Cooling
   5         27      -8.00            2   Warming
   6         29      -6.00            2   Warming
   7         31      -4.00            2   Warming
   8         34      -1.00            3   Warming
   9         36       1.00            2   Warming
  10         39       4.00            3   Warming
  11         42       7.00            3   Warming
  12         44       9.00            2   Warming
  13         45      10.00            1   Warming
  14         43       8.00           -2   Cooling
  15         41       6.00           -2   Cooling
  16         40       5.00           -1   Cooling
  17         38       3.00           -2   Cooling
  18         36       1.00           -2   Cooling
  19         35       0.00           -1   Cooling
  20         35       0.00            0   Stable
  21         34      -1.00           -1   Cooling
  22         33      -2.00           -1   Cooling
  23         36       1.00            3   Warming

Daily Temperature Summary
-----------------------------------
Minimum Temperature:        25 F
Maximum Temperature:        45 F
Average Temperature:     35.00 F
Temperature Range:          20 F

Readings Above Average:     11
Readings Below Average:     11
Readings Equal to Average:   2
Freezing Readings:           8
Largest Hourly Change:       3 F
```

Your program must use a single-dimensional array of 24 integers to store the temperature readings. Use a named constant to represent the number of readings.

Display floating-point values to two decimal places.

If the user selects an invalid menu option, display an appropriate error message and terminate the program.

You may assume that the user enters valid integer temperature values and that the minimum temperature does not exceed the maximum temperature.

Seed the random number generator once at the beginning of the program. Use meaningful variable names and named constants where appropriate.
