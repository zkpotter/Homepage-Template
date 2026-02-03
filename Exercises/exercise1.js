/* =========================================================
   WEEK 1 PRACTICE — VARIABLES, TYPES, OBJECTS, ARRAYS, SCOPE
   =========================================================
   Rules:
   - You may use:
     console.log()
     typeof
     .length
     array indexing
========================================================= */


/* =========================
   1) VARIABLES
   ========================= */

// 1) Create a variable called firstName and assign it the value "Martin".
//    Log it.
//    Reassign it to "Felix".
//    Log it again.
let firstName = "Martin"
firstName = "Felix"
console.log(firstName)

// 2) Create a constant called MAX_USERS and assign it the value 100.
//    Log it.
const MAX_USERS = 100
console.log(MAX_USERS)

// 3) Create a variable using var called legacyMode with value true.
//    Log it.
var legacyMode = true
console.log(legacyMode)


/* =========================
   2) typeof PRACTICE
   ========================= */

// 4) Log the typeof each value below:
//    "hello"
//    42
//    true
//    undefined
//    null
"hello" = string
42 = number
true = Boolean


/* =========================
   3) TYPE CONVERSION (NO OPERATORS)
   ========================= */

// 5) Convert the string "11" into a number.
//    Log the result.
let n1 = Number("11")
console.log(n1)

// 6) Convert the string "abc" into a number.
//    Log the result and its typeof.
let s1 = Number("abc")
console.log(s1)
console.log(typeof s1)

// 7) Convert the number 123 into a string.
//    Log the result.
let s2 = String(123)
console.log(s2)

// 8) Convert the following values to Boolean and log each:
//    0
//    1
//    ""
//    "text"
//    null
//    undefined
//    NaN
let b1 = Boolean(0) //false
let b2 = Boolean(1) //true
let b3 = Boolean("") //false
let b4 = Boolean("text") //true
let b5 = Boolean(null) //false
let b6 = Boolean(undefined) //false
let b7 = Boolean(NaN) //false
console.log(b1, b2, b3, b4, b5, b6, b7)


/* =========================
   4) OBJECTS
   ========================= */

// 9) Create an object called student with keys:
//    name, age, email
//    Log student.name.
let user = {
   name: "zach",
   age: 24,
   email: "example@gmail.com"
}
console.log(user.name)


// 10) Add a new key called role with value "student".
//     Log the whole object.
user.student = "student"
console.log(user)

// 11) Delete the email key from student.
//     Log the whole object.
delete user.email
console.log(user)

// 12) Create an object called profile with a nested object:
//     social → { ig: "tag", facebook: null }
//     Log the ig value.
user.social = {ig: "tag", facebook: null}
console.log(user)


/* =========================
   5) ARRAYS (NO METHODS)
   ========================= */

// 13) Create an array called items with 5 elements.
//     Log each element using its index.
let arr = ["north", "south", "east", "west", "cardinal"];
console.log(arr[0])
console.log(arr[1])
console.log(arr[2])
console.log(arr[3])
console.log(arr[4])

// 14) Log the entire items array.
console.log(arr)

// 15) Add a new value "DONE" to the end of items
//     using indexing and .length.
//     Log the array.
arr[arr.length] = "done"
console.log(arr)

// 16) Set the LAST KNOWN INDEX to undefined.
//     Log the array.
arr[arr.length - 1] = undefined
console.log(arr)


// 17) Create an array called names:
//     ["Olivia", "Emma", "Mateo", "Sam"]
//     Create two new arrays:
//     firstTwo → first two names
//     lastTwo → last two names
//     Log both arrays.
let arr = ["Olivia", "Emma", "Mateo", "Sam"];
let firstTwo = ["Olivia", "Emma"];
let lastTwo = ["Mateo", "Sam"];
console.log(firstTwo)
console.log(lastTwo)


/* =========================
   6) SCOPE
   ========================= */

// 18) Create a block { } with a let variable inside.
//     Log it inside the block.
{
   let n1 = 1985
   console.log(n1)
}

// 19) Try logging that variable outside the block
//     (comment it out after you see the error).
{
let n1 = 1985
}
//console.log(n1)
// 20) Create a block with a var variable.
//     Log it inside the block.
//     Log it again outside the block.
{
   var Number = 1985
}
console.log(n1)