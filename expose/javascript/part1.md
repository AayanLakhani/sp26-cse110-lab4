1. 20
2. 20
3. You shouldn't use var since it is in the scope of the whole function, not just the if statement, which can cause problems.
4. 20
5. It's an error because result is not defined. Since the `let` keyword was used, result is only defined in the scope of the if block, not the whole function.
6. This would be an error since you can't change the value of a const variable.
7. This would be an error because result wouldn't be defined in line 13, since it's out of the if block scope.

