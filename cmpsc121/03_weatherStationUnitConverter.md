---
layout: page
title: "Weather Station Unit Converter"
--- 

**Grading Notes: If your code does not compile, the best grade you can receive is a C. Only use techniques and concepts that have been covered in the book or lectures. Using other concepts or techniques will result in 0 credit.**

Meteorologists collect and analyze weather data from a variety of sources. Depending on the source, measurements may be reported using different units. Converting these measurements into consistent units is an important part of processing weather data.

Write a C++ program that allows the user to perform one of the following weather-related unit conversions.

| **Option** | **Conversion**                    |
|------------|-----------------------------------|
| 1          | Fahrenheit to Celsius             |
| 2          | Celsius to Fahrenheit             |
| 3          | Miles per hour to knots           |
| 4          | Knots to miles per hour           |
| 5          | Inches of mercury to hectopascals |
| 6          | Hectopascals to inches of mercury |

Your program should display a menu of available conversions and prompt the user to select one.

Using a switch statement, determine which conversion the user selected, prompt the user for the appropriate measurement, perform the conversion, and display the result.

Use the following conversion formulas.

- **Temperature**<br />
  C = (F − 32) × 5 / 9  
  F = C × 9 / 5 + 32

- **Wind Speed**<br />
  knots = mph / 1.15078  
  mph = knots × 1.15078

- **Atmospheric Pressure**<br />
  hPa = inHg × 33.8639  
  inHg = hPa / 33.8639

Display the original measurement and the converted measurement, including the appropriate units. Display both measurements to two decimal places.

If the user selects an option that is not listed in the menu, display an appropriate error message.

## Sample Execution 1

```text
Weather Station Unit Converter
------------------------------
1. Fahrenheit to Celsius
2. Celsius to Fahrenheit
3. Miles per hour to knots
4. Knots to miles per hour
5. Inches of mercury to hectopascals
6. Hectopascals to inches of mercury

Enter your selection: 3

Enter wind speed (mph): 25

25.00 mph = 21.72 knots
```

## Sample Execution 2

```text
Weather Station Unit Converter
------------------------------
1. Fahrenheit to Celsius
2. Celsius to Fahrenheit
3. Miles per hour to knots
4. Knots to miles per hour
5. Inches of mercury to hectopascals
6. Hectopascals to inches of mercury

Enter your selection: 5

Enter atmospheric pressure (inHg): 29.92

29.92 inHg = 1013.21 hPa
```

Your program should perform only one conversion per execution. You may assume that the user enters a valid numerical measurement.

Use meaningful variable names and named constants where appropriate.
