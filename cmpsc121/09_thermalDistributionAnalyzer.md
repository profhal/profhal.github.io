---
layout: page
title: "Thermal Distribution Analyzer"
---

**Grading Notes: If your code does not compile, the best grade you can receive is a C. Only use techniques and concepts that have been covered in the book or lectures. Using other concepts or techniques will result in 0 credit.**

Engineers often monitor the distribution of heat across a surface to identify potential problems with cooling systems, electronic components, and manufacturing equipment. Excessively high temperatures and large temperature differences between neighboring locations may indicate problems that require investigation.

Write a C++ program that simulates and analyzes the distribution of temperatures across a rectangular metal plate containing a 5 × 5 grid of temperature sensors.

Your program should prompt the user for the following information:

- Minimum simulated temperature (°C)

- Maximum simulated temperature (°C)

- Overheating threshold (°C)

- Maximum acceptable temperature difference between neighboring sensors (°C)

Randomly generate an integer temperature for each sensor within the specified temperature range. Store the temperatures in a two-dimensional array.

## Thermal Analysis

Using the simulated temperature readings, determine the following:

- Minimum temperature

- Maximum temperature

- Average temperature

- Number of sensors at or above the overheating threshold

- Average temperature of each row

- Average temperature of each column

- Number of locations with excessive temperature differences

A location has an excessive temperature difference if the absolute difference between its temperature and the temperature of any of its immediate neighbors exceeds the maximum acceptable temperature difference.

Consider only horizontal and vertical neighbors. Do not consider diagonal neighbors.

A location should be counted only once, even if it has excessive temperature differences with multiple neighbors.

## Thermal Map

Display the temperature readings as a grid that reflects the physical arrangement of the sensors.

Additionally, display a thermal status map using the following classifications:

| **Symbol** | **Classification**                                    |
|------------|-------------------------------------------------------|
| .          | Normal                                                |
| H          | Overheating                                           |
| D          | Excessive temperature difference                      |
| X          | Both overheating and excessive temperature difference |

## Function Requirements

Your program must define and use the following functions.

| **Function**           | **Purpose**                                                                                                                        |
|------------------------|------------------------------------------------------------------------------------------------------------------------------------|
| generateTemperatures   | Populate the two-dimensional array with randomly generated temperatures.                                                           |
| displayTemperatures    | Display the grid of temperature readings.                                                                                          |
| findMinimum            | Return the minimum temperature.                                                                                                    |
| findMaximum            | Return the maximum temperature.                                                                                                    |
| calculateAverage       | Return the average temperature of all sensors.                                                                                     |
| calculateRowAverage    | Return the average temperature of a specified row.                                                                                 |
| calculateColumnAverage | Return the average temperature of a specified column.                                                                              |
| hasExcessiveDifference | Determine whether a specified location has an excessive temperature difference with any of its neighbors.                          |
| classifyLocation       | Return the thermal status symbol for a specified location.                                                                         |
| displayThermalMap      | Display the thermal status map and update the counts of overheating and excessive-difference locations using reference parameters. |

Functions that do not modify the temperature readings should declare the array parameter as const.

## Sample Execution

```text
Thermal Distribution Analyzer

Enter minimum temperature (C): 20
Enter maximum temperature (C): 50
Enter overheating threshold (C): 40
Enter maximum temperature difference (C): 10

Temperature Readings (C)
-------------------------
  25   27   29   31   33
  27   29   31   33   35
  29   31   48   35   37
  31   33   35   37   39
  33   35   37   39   41

Thermal Status Map
-------------------------
   .    .    .    .    .
   .    .    D    .    .
   .    D    X    D    .
   .    .    D    .    .
   .    .    .    .    H

Legend
. - Normal
H - Overheating
D - Excessive temperature difference
X - Both conditions

Row Averages (C)
-------------------------
Row 1: 29.00
Row 2: 31.00
Row 3: 36.00
Row 4: 35.00
Row 5: 37.00

Column Averages (C)
-------------------------
Column 1: 29.00
Column 2: 31.00
Column 3: 36.00
Column 4: 35.00
Column 5: 37.00

Thermal Analysis Summary
-------------------------
Minimum Temperature:           25 C
Maximum Temperature:           48 C
Average Temperature:        33.60 C
Overheating Locations:           2
Excessive Difference Locations:  5
```

Your program must use a two-dimensional array of integers to store the temperature readings. Use named constants to represent the number of rows and columns.

Display all averages to two decimal places.

You may assume that the user enters valid integer values, that the minimum temperature does not exceed the maximum temperature, and that the maximum acceptable temperature difference is nonnegative.

Seed the random number generator once at the beginning of the program. Your results will likely differ from those shown in the sample execution.

Use meaningful variable names and named constants where appropriate.
