1. Line 12 will print out prices.length, since var has function scope, it'll print out the final value of i in the for loop, which is prices.length.
2. Line 13 will print the final value of discountedPrice calculated when i = prices.length - 1, since it is defined with var and thus is in the scope of the whole function and not just the for loop.
3. Line 14 will print the final value of finalPrice since var gives the variable the scope of the whole function.
4. The function will return an array of the prices discounted by the value passed in, after calculating it for all the prices in the for loop.
5. Line 12 will cause an error, as i is not defined. `let` gives the variable i the scope of the for loop, so out of the for loop, i is not defined.
6. Line 13 will also give an error, since discountedPrice is defined inside the for loop with the `let` keyword, it's out of scope by the time we get to line 13, so an error is thrown.
7. Line 14 prints the value of finalPrice that was calculated when i = prices.length - 1. It was defined with `let` outside of the for loop, so it is in scope when line 14 is executed.
8. This function will return an array of the prices discounted by the value passed in, after calculating it for all the prices in the for loop.
9. Line 11 throws an error since i is defined with the `let` keyword in the for loop, so it's out of scope when the program tries to print it.
10. Line 12 will print out the length of the prices array.
11. This function will return an array of the prices discounted by the value passed in, after calculating it for all the prices in the for loop.
