---
layout: page
title: "Projectile Motion Simulator"
---

**Grading Notes: If your code does not compile, the best grade you can receive is a C. Only use techniques and concepts that have been covered in the book or lectures. Using other concepts or techniques will result in 0 credit.**

Engineers often use computer simulations to predict the behavior of moving objects. One example is projectile motion, in which an object is launched with an initial velocity at a specified angle.

Write a C++ program that simulates the trajectory of a projectile launched from ground level.

Your program should prompt the user for the following information:

- Initial velocity (meters per second)

- Launch angle (degrees)

- Simulation time interval (seconds)

Assume that air resistance is negligible and that gravitational acceleration is 9.81 m/s².

## Calculations

- **Angle Conversion**<br />
  The trigonometric functions provided by the C++ \<cmath\> library expect angles expressed in radians.  
    
  radians = degrees × π / 180

- **Initial Horizontal Velocity**<br />  
    
  Vₓ = V × cos(θ)  
    
  where V is the initial velocity and θ is the launch angle expressed in radians.

- **Initial Vertical Velocity**<br />  
    
  Vᵧ = V × sin(θ)  
    
  where V is the initial velocity and θ is the launch angle expressed in radians.

- **Horizontal Position**<br />  
  
  x = Vₓ × t

- **Vertical Position**<br />  
    
  y = Vᵧ × t − 0.5 × g × t²

- **Vertical Velocity**<br />  
    
  vᵧ = Vᵧ − g × t

## Simulation

Beginning at time zero, calculate and display the horizontal position, vertical position, and vertical velocity of the projectile at each time interval.

For each calculated position, classify the motion of the projectile as follows:

| **Condition**                 | **Classification** |
|-------------------------------|--------------------|
| Vertical velocity is positive | Ascending          |
| Vertical velocity is zero     | At Peak            |
| Vertical velocity is negative | Descending         |

Continue the simulation until the next calculated vertical position would be below ground level. Do not display positions below ground level.

At the conclusion of the simulation, display the following theoretical values:

- **Total Flight Time**<br />  
    
  T = 2 × Vᵧ / g

- **Maximum Height**<br />  
    
  H = Vᵧ² / (2 × g)

- **Horizontal Range**<br />  
    
  R = Vₓ × T

## Function Requirements

Your program must define and use the following functions.

| **Function**       | **Purpose**                                                                             |
|--------------------|-----------------------------------------------------------------------------------------|
| degreesToRadians   | Convert an angle from degrees to radians.                                               |
| horizontalPosition | Calculate the horizontal position at a specified time.                                  |
| verticalPosition   | Calculate the vertical position at a specified time.                                    |
| verticalVelocity   | Calculate the vertical velocity at a specified time.                                    |
| flightTime         | Calculate the total flight time.                                                        |
| maximumHeight      | Calculate the maximum height.                                                           |
| motionStatus       | Return a string describing the motion of the projectile based on its vertical velocity. |

All function parameters must be passed by value. Each function should return its calculated result rather than display it.

## Sample Execution

```text
Projectile Motion Simulator

Enter initial velocity (m/s): 20
Enter launch angle (degrees): 45
Enter time interval (seconds): 0.5

Time (s)   X (m)    Y (m)   Vy (m/s)   Status
------------------------------------------------
    0.00    0.00     0.00      14.14   Ascending
    0.50    7.07     5.84       9.24   Ascending
    1.00   14.14     9.24       4.33   Ascending
    1.50   21.21    10.18      -0.57   Descending
    2.00   28.28     8.66      -5.48   Descending
    2.50   35.36     4.70     -10.38   Descending

Trajectory Summary
------------------------------
Total Flight Time:  2.88 s
Maximum Height:    10.19 m
Horizontal Range:  40.77 m
```

Display all floating-point values to two decimal places.

You may assume that the user enters a positive initial velocity, a launch angle greater than zero and less than 90 degrees, and a positive simulation time interval.

Use meaningful variable names and named constants where appropriate.
