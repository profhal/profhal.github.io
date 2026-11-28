---
layout: page
title: "Electrical Component Inventory System"
---

**Grading Notes: If your code does not compile, the best grade you can receive is a C. Only use techniques and concepts that have been covered in the book or lectures. Using other concepts or techniques will result in 0 credit.**

Engineering laboratories often maintain inventories of electronic components, mechanical parts, and other materials. Each type of component may be identified by a unique part number. Organizing these part numbers allows technicians to quickly determine whether a particular component is available.

Write a C++ program that simulates an inventory of electronic components and allows the user to search for specific part numbers.

## Inventory Generation

Your program should initially prompt the user for the number of distinct components to include in the inventory. The inventory may contain up to 100 distinct components.

Randomly generate a four-digit integer part number between 1000 and 9999, inclusive, for each component.

Each part number must be unique. If a generated part number already exists in the inventory, generate another part number.

Store the part numbers in a single-dimensional array.

## Inventory Organization

Once the inventory has been generated:

1.  Display the original, unsorted inventory.

2.  Sort the part numbers in ascending order using selection sort.

3.  Display the sorted inventory.

Display a maximum of ten part numbers per line.

## Inventory Search

Repeatedly prompt the user to enter a part number to locate in the inventory.

Use binary search to determine whether the requested part number exists.

If the part number is found, display its position in the sorted inventory. Positions should be numbered beginning with 1.

If the part number is not found, display an appropriate message.

For each search, also display the number of array elements examined by the binary search algorithm.

Continue accepting search requests until the user enters 0.

## Search Summary

At the conclusion of the program, display:

- Total number of searches performed

- Number of successful searches

- Number of unsuccessful searches

- Average number of array elements examined per search

Do not include the sentinel value of 0 in the search statistics. If no searches were performed, report the average as 0.00.

## Function Requirements

Your program must define and use the following functions.

| **Function**      | **Purpose**                                                                                                                                       |
|-------------------|---------------------------------------------------------------------------------------------------------------------------------------------------|
| generateInventory | Populate the array with unique, randomly generated part numbers.                                                                                  |
| linearSearch      | Determine whether a part number already exists in the inventory during inventory generation.                                                      |
| displayInventory  | Display the contents of the inventory.                                                                                                            |
| selectionSort     | Sort the inventory in ascending order using the selection sort algorithm.                                                                         |
| binarySearch      | Return the index of a requested part number, or −1 if it is not found. Use a reference parameter to report the number of array elements examined. |

Functions that do not modify the contents of the array should declare the array parameter as const.

## Sample Execution

```text
Electronic Component Inventory System

Enter number of components: 12

Original Inventory
--------------------------------------------------
4821  1734  8256  3912  6048  2195  7530  9682  5107  3476
8901  1263

Sorted Inventory
--------------------------------------------------
1263  1734  2195  3476  3912  4821  5107  6048  7530  8256
8901  9682

Enter part number to locate (0 to quit): 4821
Part found at position 6.
Elements examined: 1

Enter part number to locate (0 to quit): 9682
Part found at position 12.
Elements examined: 4

Enter part number to locate (0 to quit): 5000
Part not found.
Elements examined: 3

Enter part number to locate (0 to quit): 1263
Part found at position 1.
Elements examined: 3

Enter part number to locate (0 to quit): 0

Search Summary
----------------------------------
Total Searches:              4
Successful Searches:         3
Unsuccessful Searches:       1
Average Elements Examined: 2.75
```

Your program must implement the selection sort and binary search algorithms. Do not use sorting or searching functions provided by the C++ standard library.

Count each examination of the middle element during binary search as one element examined, regardless of the number of comparisons performed on that element.

Use a fixed-size, single-dimensional array capable of storing 100 part numbers. Only the occupied portion of the array should be processed by your searching, sorting, and display functions.

You may assume that the user enters an inventory size between 1 and 100 and valid integer search values.

Seed the random number generator once at the beginning of the program. Display the average number of elements examined to two decimal places.

Use meaningful variable names and named constants where appropriate.
