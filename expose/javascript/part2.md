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
12. Objects
    A. student.name
    B. student["Grad Year"]
    C. student.greeting()
    D. student["Favorite Teacher"].name
    E. student.courseLoad[0]
13. Arithmetic
    A. '32', because of string concatenation
    B. 1, '3' got converted to 3
    C. 3, null maps to 0
    D. '3null', null got converted to 'null'
    E. 4, true maps to 1
    F. 0, both false and null map to 0
    G. '3undefined', undefined got concatenated
    H. NaN, subtraction doesn't work if it can't easily map to an integer
14. Comparision
    A. true, '2' got mapped to 2
    B. false, alphabetically sorted
    C. true, '2' got mapped to 2
    D. false, no mapping is allowed with ===
    E. false, true maps to 1
    F. true, 2 maps to true when forced to
15. == checks to see if they're equal with mapping between different data types allowed, but === checks to see if the data types are equal too, so its stricter.
17. The result will be [2,4,6], since the callback function justs doubles all the numbers in the array, which is returned as newArr.
19. 1 4 3 2  
