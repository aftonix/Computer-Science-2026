# Simple Fibonacci Sequence Generator
limit = int(input("Enter the maximum value: "))

a = 0
b = 1

while a <= limit:
    print(a, end=" ")
    
    # Calculate the next Fibonacci number
    nth = a + b
    # Update a and b
    a = b
    b = nth
