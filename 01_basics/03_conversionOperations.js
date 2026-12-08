let score = 33
console.log(typeof score) // number
// NaN is a special value that represents "Not-a-Number". It is the result of an invalid mathematical operation, such as dividing zero by zero or taking the square root of a negative number. In JavaScript, NaN is considered a number type, but it is not equal to any other value, including itself. You can check if a value is NaN using the isNaN() function.
// "33"=>33
// "33abc"=>NaN
// true =>1
let isLoggedIn = 0
let booleanIsLoggedIn = Boolean(isLoggedIn)

console.log(booleanIsLoggedIn) // true