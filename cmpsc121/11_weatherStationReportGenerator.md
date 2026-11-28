---
layout: page
title: "Weather Station Report Generator"
---

**Grading Notes: If your code does not compile, the best grade you can receive is a C. Only use techniques and concepts that have been covered in the book or lectures. Using other concepts or techniques will result in 0 credit.**

Weather stations collect atmospheric measurements that can be processed and presented in a variety of formats. One way to make this information accessible is to generate an HTML report that can be viewed using a web browser.

Write a C++ program that reads weather station data from a text file, transforms the data, and generates an HTML document containing a table of the transformed data.

## Input File

The input file contains up to 100 weather observations. Here is an example data file \[weather.txt\].

Each line contains four whitespace-separated numerical values:

- Temperature (degrees Fahrenheit)

- Wind speed (miles per hour)

- Atmospheric pressure (inches of mercury)

- Relative humidity (percentage)

The input file does not contain column headings or a count of the number of observations.

The following is an example input file, weather.txt:

```text
32.0 10.0 30.12 65.0
41.0 15.0 29.85 72.0
50.0 8.0 29.92 58.0
68.0 5.0 30.05 45.0
77.0 12.0 29.78 81.0
```

Read the observations into a two-dimensional array capable of storing 100 rows and four columns. Keep track of the actual number of observations read from the file.

## Data Transformation

Convert the measurements using the following formulas:

- **Temperature (Celsius)  
    
  **C = (F − 32) × 5 / 9

- **Wind Speed (Kilometers per Hour)  
    
  **km/h = mph × 1.609344

- **Atmospheric Pressure (Hectopascals)  
    
  **hPa = inHg × 33.8639

Relative humidity does not require conversion but we do need to classify each observation according to its relative humidity.

| **Relative Humidity**      | **Classification** |
|----------------------------|--------------------|
| Below 30%                  | Dry                |
| 30% through 60%, inclusive | Moderate           |
| Above 60%                  | Humid              |

## HTML Report

Generate an HTML document containing the transformed weather observations.

Each observation should occupy one row of an HTML table. The table should contain the following columns:

- Observation number

- Temperature (°C)

- Wind speed (km/h)

- Atmospheric pressure (hPa)

- Relative humidity (%)

- Humidity classification

Display all numerical measurements to two decimal places.

The generated HTML document should follow the structure illustrated below.

```html
<!DOCTYPE html>
<html>
<head>
    <title>Weather Station Report</title>
    <style>
        table {
            border-collapse: collapse;
        }
        th, td {
            border: 1px solid black;
            padding: 8px;
        }
        th {
            background-color: lightgray;
        }
    </style>
</head>
<body>
    <h1>Weather Station Report</h1>
    <table>
        <tr>
            <th>Observation</th>
            <th>Temperature (C)</th>
            <th>Wind Speed (km/h)</th>
            <th>Pressure (hPa)</th>
            <th>Humidity (%)</th>
            <th>Classification</th>
        </tr>
        <tr>
            <td>1</td>
            <td>0.00</td>
            <td>16.09</td>
            <td>1019.98</td>
            <td>65.00</td>
            <td>Humid</td>
        </tr>
    </table>
</body>
</html>
```

The example illustrates the HTML generated for a single observation. Your program should generate a table row for every observation read from the input file.

The surrounding HTML, including the table headings and styling, may be hardcoded.

## Function Requirements

Your program must define and use the following functions.

| **Function**          | **Purpose**                                                                          |
|-----------------------|--------------------------------------------------------------------------------------|
| readObservations      | Read the input file, populate the array, and return the number of observations read. |
| fahrenheitToCelsius   | Convert a temperature to degrees Celsius.                                            |
| mphToKph              | Convert a wind speed to kilometers per hour.                                         |
| inHgToHpa             | Convert atmospheric pressure to hectopascals.                                        |
| transformObservations | Convert the measurements stored in the array to their new units.                     |
| classifyHumidity      | Return the humidity classification for an observation.                               |
| generateReport        | Generate the HTML document using the transformed data.                               |

## Sample Execution

```text
Weather Station Report Generator

Enter input filename: weather.txt
Enter output filename: report.html

Reading observations...
5 observations loaded.

Transforming observations...
Generating HTML report...

Report successfully written to report.html.
```

If either file cannot be opened, display an appropriate error message and terminate the program.

You may assume that the input file contains between 1 and 100 observations and that all observations contain four valid numerical values.

Use named constants to represent the maximum number of observations and the number of measurements per observation.

After running your program, open the generated HTML document in a web browser to verify its contents.
