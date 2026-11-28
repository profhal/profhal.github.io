---
layout: page
title: "Wind Turbine Power Estimator"
---

**Grading Notes: If your code does not compile, the best grade you can receive is a C. Only use techniques and concepts that have been covered in the book or lectures. Using other concepts or techniques will result in 0 credit.**

Wind turbines convert the kinetic energy of moving air into electrical energy. The amount of electrical energy a wind turbine can generate depends on several factors, including the length of its blades, the speed of the wind, the density of the air, and the efficiency of the turbine.

Write a C++ program that estimates the electrical power and daily energy production of a wind turbine.

Your program should prompt the user for the following information:

- Blade length (meters)

- Wind speed (meters per second)

- Air density (kilograms per cubic meter)

- Turbine efficiency (percentage)

Using this information, calculate the following quantities.

- **Swept Area**<br />
  The swept area is the area of the circle formed by the rotating turbine blades  
    
  A = πr²  
    
  where r is the length of a turbine blade. Use 3.14159265 as the value of π.

- **Available Wind Power**<br /> 
  The power available in the wind, measured in watts, is given by  
    
  P = 0.5 × ρ × A × v³  
    
  where ρ is the air density, A is the swept area, and v is the wind speed.

- **Electrical Power**<br />  
  A wind turbine converts only a portion of the available wind power into electrical power. The estimated electrical power, measured in kilowatts, is given by  
    
  Pₑ = (P × η) / 1000  
    
  where η is the turbine efficiency expressed as a decimal rather than a percentage.

- **Daily Energy Production**<br />  
  Assuming the wind speed and other conditions remain constant throughout the day, the estimated daily energy production, measured in kilowatt-hours, is given by  
    
  E = 24 × Pₑ  
    
  Your program should display the swept area, available wind power (in kilowatts), estimated electrical power (in kilowatts), and estimated daily energy production (in kilowatt-hours).

Display all calculated values to two decimal places.

## Sample Execution

```text
Wind Turbine Power Estimator

Enter blade length (m): 20
Enter wind speed (m/s): 8
Enter air density (kg/m^3): 1.225
Enter turbine efficiency (%): 35

Turbine Performance
------------------------------
Swept Area:            1256.64 m^2
Available Wind Power:   394.08 kW
Electrical Power:       137.93 kW
Daily Energy Output:   3310.29 kWh
```

You may assume that the user enters valid values. Use meaningful variable names and named constants where appropriate.
