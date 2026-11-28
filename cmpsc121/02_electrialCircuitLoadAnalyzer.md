---
layout: page
title: "Electrical Circuit Load Analyzer"
---

**Grading Notes: If your code does not compile, the best grade you can receive is a C. Only use techniques and concepts that have been covered in the book or lectures. Using other concepts or techniques will result in 0 credit.**

Electrical circuits are designed to operate within certain limits. Exceeding these limits can damage equipment, cause overheating, or trip a circuit breaker. Engineers must consider both the electrical demands of a device and the capacity of the circuit supplying it.

Write a C++ program that analyzes the electrical load of a resistive device connected to a circuit.

Your program should prompt the user for the following information:

- Supply voltage (volts)

- Device resistance (ohms)

- Circuit breaker rating (amps)

Using this information, calculate the following quantities.

- **Current**<br />  
  Using Ohm's Law, calculate the current drawn by the device.  
    
  I = V / R  
    
  where V is the supply voltage and R is the device resistance.

- **Power**<br /> 
  Calculate the electrical power consumed by the device, measured in watts.  
    
  P = V × I

- **Circuit Utilization**<br />  
  Calculate the percentage of the circuit breaker's rated capacity being used by the device.  
    
  U = (I / B) × 100  
    
  where B is the circuit breaker rating.

- **Circuit Status**<br />  
  Classify the circuit utilization according to the following criteria:

| **Utilization**                    | **Status**  |
|------------------------------------|-------------|
| Less than 50%                      | Light Load  |
| At least 50% but less than 80%     | Normal Load |
| At least 80% but no more than 100% | Heavy Load  |
| Greater than 100%                  | Overloaded  |

If the circuit utilization is greater than 100%, display an additional warning indicating that the current exceeds the circuit breaker rating.

Your program should display the calculated current, power, circuit utilization, and circuit status. Display all calculated numerical values to two decimal places.

## Sample Execution 1

```text
Electrical Circuit Load Analyzer

Enter supply voltage (V): 120
Enter device resistance (ohms): 10
Enter circuit breaker rating (A): 15

Circuit Analysis
------------------------------
Current:       12.00 A
Power:       1440.00 W
Utilization:   80.00%
Status: Heavy Load
```

## Sample Execution 2

```text
Electrical Circuit Load Analyzer

Enter supply voltage (V): 120
Enter device resistance (ohms): 6
Enter circuit breaker rating (A): 15

Circuit Analysis
------------------------------
Current:       20.00 A
Power:       2400.00 W
Utilization:  133.33%
Status: Overloaded

WARNING: Current exceeds circuit breaker rating.
```

You may assume that the user enters valid, positive values. Use meaningful variable names and named constants where appropriate.
