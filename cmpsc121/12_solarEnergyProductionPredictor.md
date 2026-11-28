---
layout: page
title: "Solar Energy Production Predictor"
---

***Grading Notes: If your code does not compile, the best grade you can receive is a C. Only use techniques and concepts that have been covered in the book or lectures. Using other concepts or techniques will result in 0 credit.***

Solar energy production depends on several environmental factors, including temperature, cloud cover, and the number of daylight hours. Historical production data can be used to estimate how much energy a solar installation might produce under similar environmental conditions in the future.

Write a C++ program that uses historical solar energy production data to predict future energy production using a simplified machine learning algorithm known as k-nearest neighbors.

## Historical Data

The input file will contain an unknown number of historical daily observations from a single solar energy installation.  Here is an example input file [solar.txt].

Each observation consists of four whitespace-separated numerical values.

| **Column** | **Measurement**           | **Units**       |
|------------|---------------------------|-----------------|
| 1          | Average daily temperature | Degrees Celsius |
| 2          | Average cloud cover       | Percentage      |
| 3          | Daylight duration         | Hours           |
| 4          | Total energy produced     | Kilowatt-hours  |

The following is an example input file, solar.txt:

```text
30.0 60.0 12.0 25.0
20.0 40.0 10.0 30.0
10.0 0.0 8.0 40.0
20.0 60.0 10.0 24.0
22.0 40.0 10.0 32.0
```

The input file does not contain column headings or a count of the number of observations.

**Dynamic Memory Allocation**

Because the number of historical observations is unknown, your program must dynamically allocate memory to store the data.

Initially, allocate sufficient memory to store four observations.

Whenever the array reaches its capacity and another observation needs to be stored:

1.  Dynamically allocate a new array with twice the capacity of the current array.

2.  Copy the existing observations into the new array.

3.  Deallocate the memory occupied by the original array.

4.  Update the pointer to reference the new array.

5.  Update the capacity of the array.

Keep track of both the number of observations stored and the current capacity of the array.

Display a message each time the array grows.

## Historical Data Analysis

After loading the historical data, calculate and display the following information:

- Number of historical observations

- Final array capacity

- Number of times the array was expanded

- Minimum daily energy production

- Maximum daily energy production

- Average daily energy production

- Total energy production across all observations

## Energy Production Prediction

Prompt the user to enter the anticipated environmental conditions for a future day:

- Average temperature (°C)

- Average cloud cover (%)

- Daylight duration (hours)

Also prompt the user for the number of historical observations, k, to use when making the prediction.

The value of k must be greater than zero and cannot exceed the number of historical observations.

**Step 1: Calculate Similarity**

Determine how closely each historical observation resembles the anticipated environmental conditions.

Calculate a similarity score using the following formula:

D = ((T − Tₚ) / 10)² + ((C − Cₚ) / 20)² + ((H − Hₚ) / 2)²

where:

- T is the historical temperature.

- C is the historical cloud cover.

- H is the historical daylight duration.

- Tₚ is the anticipated temperature.

- Cₚ is the anticipated cloud cover.

- Hₚ is the anticipated daylight duration.

A smaller similarity score indicates that a historical observation more closely resembles the anticipated conditions. A score of zero indicates an exact match.

The divisors in the formula help account for differences in the scales of the three measurements.

**Step 2: Sort the Observations**

Use selection sort to organize the historical observations in ascending order according to their similarity scores.

When two observations are exchanged during sorting, all measurements associated with those observations must remain together.

**Step 3: Select the Nearest Neighbors**

Select the first k observations from the sorted data.

These observations represent the historical days whose environmental conditions most closely resemble the anticipated conditions.

Display the selected observations, including their similarity scores and actual energy production.

**Step 4: Make a Prediction**

Calculate the predicted energy production as the arithmetic mean of the energy produced by the k selected observations.

Also determine the minimum and maximum energy production among the selected observations. These values provide a historical range of production under similar conditions.

**Step 5: Classify the Prediction**

Compare the predicted energy production to the average daily energy production calculated from the entire historical data set.

| **Predicted Production**                   | **Classification** |
|--------------------------------------------|--------------------|
| Below 80% of the historical average        | Below Normal       |
| 80% through 120% of the historical average | Normal             |
| Above 120% of the historical average       | Above Normal       |

Display the predicted energy production, the historical production range of the selected observations, and the classification.

## Multiple Predictions

Allow the user to make multiple predictions without reloading the historical data.

For each prediction, recalculate the similarity scores and sort the observations based on the newly entered environmental conditions.

Continue making predictions until the user indicates that no additional predictions are desired.

## HTML Report

Generate an HTML document named solar-report.html containing the results of the predictions.

The report should include a historical data summary followed by a table containing the following information for each prediction:

- Anticipated temperature

- Anticipated cloud cover

- Anticipated daylight duration

- Number of neighbors used

- Predicted energy production

- Minimum energy production among the neighbors

- Maximum energy production among the neighbors

- Production classification

Each prediction should occupy one row of the table.

The surrounding HTML, including the table headings and styling, may be hardcoded. Write each prediction to the report as it is completed.

## HTML Report

Generate an HTML document named solar-report.html containing a summary of the historical data and the results of all predictions made during the execution of the program.

The report should contain three sections:

- A title identifying the report.

- A summary of the historical data and energy production statistics.

- A table containing the results of each prediction.

The generated HTML document should follow the structure illustrated below. This example contains the historical data summary and the results of one prediction.

```html
<!DOCTYPE html>
<html>
<head>
    <title>Solar Energy Production Report</title>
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
    <h1>Solar Energy Production Report</h1>

    <h2>Historical Data Summary</h2>
    <table>
        <tr>
            <th>Statistic</th>
            <th>Value</th>
        </tr>
        <tr>
            <td>Observations</td>
            <td>5</td>
        </tr>
        <tr>
            <td>Minimum Production (kWh)</td>
            <td>24.00</td>
        </tr>
        <tr>
            <td>Maximum Production (kWh)</td>
            <td>40.00</td>
        </tr>
        <tr>
            <td>Average Production (kWh)</td>
            <td>30.20</td>
        </tr>
        <tr>
            <td>Total Production (kWh)</td>
            <td>151.00</td>
        </tr>
    </table>

    <h2>Energy Production Predictions</h2>
    <table>
        <tr>
            <th>Prediction</th>
            <th>Temperature (C)</th>
            <th>Cloud Cover (%)</th>
            <th>Daylight (hours)</th>
            <th>Neighbors</th>
            <th>Predicted Production (kWh)</th>
            <th>Minimum Production (kWh)</th>
            <th>Maximum Production (kWh)</th>
            <th>Classification</th>
        </tr>
        <tr>
            <td>1</td>
            <td>20.00</td>
            <td>40.00</td>
            <td>10.00</td>
            <td>3</td>
            <td>28.67</td>
            <td>24.00</td>
            <td>32.00</td>
            <td>Normal</td>
        </tr>
    </table>
</body>
</html>
```

The HTML document should be generated incrementally:

1.  After loading and analyzing the historical data, open the output file and write the opening HTML, historical data summary, and prediction table headings.

2.  After each prediction, write a new row to the prediction table.

3.  When the user indicates that no additional predictions are desired, write the closing HTML tags and close the output file.

Be sure to

- Number the predictions sequentially, beginning with 1.

- Display all floating-point values to two decimal places.

The HTML structure, headings, and styling may be hardcoded. However, all numerical results and classifications must be generated by your program.

It is not necessary to store the results of previous predictions in an array.

## Function Requirements

Your program must define and use functions that perform the following operations.

| **Function**                  | **Purpose**                                                                             |
|-------------------------------|-----------------------------------------------------------------------------------------|
| allocateObservations          | Dynamically allocate storage for historical observations.                               |
| deallocateObservations        | Release dynamically allocated storage.                                                  |
| expandObservations            | Double the capacity of the array while preserving existing observations.                |
| readObservations              | Read the historical data, expanding the array as necessary.                             |
| calculateHistoricalStatistics | Calculate historical energy production statistics.                                      |
| calculateSimilarity           | Calculate the similarity score for an individual observation.                           |
| updateSimilarityScores        | Calculate and store the similarity scores for all observations.                         |
| selectionSort                 | Sort observations according to their similarity scores.                                 |
| displayNeighbors              | Display the k most similar historical observations.                                     |
| predictProduction             | Calculate the average, minimum, and maximum production among the selected observations. |
| classifyProduction            | Return the classification of the predicted energy production.                           |
| writeReportHeader             | Write the opening HTML, historical summary, and table headings.                         |
| writePrediction               | Write a prediction as a row in the HTML table.                                          |
| writeReportFooter             | Write the closing HTML.                                                                 |

Use pass-by-reference when a function needs to modify a variable belonging to its caller, including when a function needs to update a pointer.

## Sample Execution

```text
Solar Energy Production Predictor

Enter historical data filename: solar.txt

Loading historical observations...
Expanding array from 4 to 8 observations.

Historical Data Summary
----------------------------------------
Observations Loaded:          5
Array Capacity:               8
Array Expansions:             1

Minimum Production:       24.00 kWh
Maximum Production:       40.00 kWh
Average Production:       30.20 kWh
Total Production:        151.00 kWh

Energy Production Prediction
----------------------------------------
Enter anticipated temperature (C): 20
Enter anticipated cloud cover (%): 40
Enter anticipated daylight (hours): 10
Enter number of neighbors: 3

Most Similar Historical Observations
-------------------------------------------------------
Temp (C)  Cloud (%)  Daylight  Production   Similarity
-------------------------------------------------------
   20.00      40.00     10.00       30.00         0.00
   22.00      40.00     10.00       32.00         0.04
   20.00      60.00     10.00       24.00         1.00

Prediction Summary
----------------------------------------
Predicted Production:     28.67 kWh
Historical Minimum:       24.00 kWh
Historical Maximum:       32.00 kWh
Classification:          Normal

Make another prediction (Y/N)? N

Report written to solar-report.html.
```

## Additional Requirements

- Use pointers, dynamic memory allocation, and dynamically allocated arrays to store the historical observations.

- Use new\[\] and delete\[\] to manage dynamically allocated arrays.

- Do not use vectors or other standard library containers to store the historical observations.

- Provide an additional column in the dynamically allocated array to store the calculated similarity score for each observation.

- Use selection sort rather than a sorting function provided by the C++ standard library.

- Release all dynamically allocated memory before terminating the program.

- Handle situations in which the input or output file cannot be opened.

- Handle an empty input file by displaying an appropriate message and terminating the program.

- Validate the number of neighbors requested by the user.

- Display all floating-point values to two decimal places.

- Use meaningful variable names and named constants where appropriate.

You may assume that the historical data file, if not empty, contains complete observations consisting of four valid numerical values. You may also assume that the anticipated environmental conditions entered by the user are valid.

After running your program, open the generated HTML report in a web browser to verify its contents.
