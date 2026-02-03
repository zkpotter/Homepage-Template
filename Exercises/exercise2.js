/* =========================================================
   EXERCISES — Operators, Strings, Comparison, Logical
   (Same difficulty, different code)
   =========================================================
   Instructions:
   - Write code under each problem.
   - Use console.log() to test your answers.
   - Ignore loops for now (no for/while needed).
========================================================= */


/* =========================
   PART 1: ARITHMETIC OPERATORS
   ========================= */

// 1) Create two numbers: price = 24.50 and taxRate = 0.08
//    Calculate taxAmount (price * taxRate) and log it.
let price = 24.50;
let tax = 0.08;
console.log(price * tax);

// 2) Create a variable total = 50.
//    Add 12.75 to it using compound assignment.
//    Log total.
let total = 50;
total += 12.75;

// 3) Create two numbers: a = 17 and b = 5
//    Log the remainder when a is divided by b.
//let a = 17;
//let b = 5;
///console.log(a % b);

// 4) Create a variable base = 3.
//    Create a variable power = 4.
//    Calculate base to the power of power and log it.
let base = 3;
let power = 4;
console.log(base ** power);

// 5) Create a string numStr = "200".
//    Convert it into a number using unary + and log:
//      - the converted value
//      - typeof the converted value
let numStr = "200";
console.log(+numStr);


/* =========================
   PART 2: UNARY + / - (COERCION / NEGATION)
   ========================= */

// 6) Create a string negativeStr = "15".
//    Convert it into -15 using unary minus.
//    Log the result.
let negativeStr = "15";
console.log(-negativeStr);

// 7) Predict the output (write a comment), then run it:
   console.log(+"abc"); // NaN
   console.log(-"7"); // -7
   console.log(+"12"); // 12
//    (Uncomment to test)



/* =========================
   PART 3: STRING TOOLS (CONCAT + TEMPLATE LITERALS)
   ========================= */

// 8) Create variables city = "Tokyo" and country = "Japan".
//    Use concatenation (+) to log: "Tokyo, Japan"
let city = "Tokyo";
let country = "Japan";
console.log(city + ", " + country);

// 9) Create variables user = "Gandalf" and level = 99.
//    Use a template literal to log:
//    "User Gandalf is level 99"
let user = gandalf; 
let lvl = 99;
console.log(`User ${user} is level ${level}`);

// 10) Create a multi-line template literal called message that contains:
//     Line 1: "Welcome!"
//     Line 2: "Please read the rules."
//     Log message.
const header = `Welcome!
Please read the rules`


/* =========================
   PART 4: COMPARISON OPERATORS
   ========================= */

// 11) Create variables n1 = 10 and n2 = "10".
//     Log these comparisons:
//     - n1 === n2
//     - n1 == n2
let n1 = 10;
let n2 = "10";
console.log(n1 === n2);
console.log(n1 == n2);

// 12) Create variable age = 20.
//     Log whether age is greater than or equal to 18.
let age = 18;
console.log(age >= 18);

// 13) Create two strings word1 = "cat" and word2 = "dog".
//     Log whether word1 is less than word2 (lexicographic).
let w1 = "cat";
let w2 = "dog";
console.log(w1 < w2);

// 14) Create variable score = 75.
//     Log whether score is NOT equal to 100 (use !==).
let score = 75;
console.log(score !== 100);


/* =========================
   PART 5: LOGICAL OPERATORS (&&, ||, !)
   ========================= */

// 15) Create variables hasTicket = true and isVip = false.
//     Log the result of:
//     - hasTicket && isVip
//     - hasTicket || isVip
let hasTicket = true;
let isVip = false;
console.log(hasTicket && isVip);
console.log(hasTicket || isVip);

// 16) Create variable isOnline = false.
//     Log the opposite value using !
let isOnline = false;
console.log(!isOnline);

// 17) Short-circuit practice:
//     Log the result of:
//     - "Admin" || "Guest"
//     - "" || "Guest"
console.log("admin" || "guest");
console.log("" || "guest");


// 18) Short-circuit practice with AND:
//     Log the result of:
//     - 0 && "Hello"
//     - 1 && "Hello"
console.log(0 && "Hello");
console.log(1 && "Hello");

// 19) Create variables usernameInput = "".
//     Create displayName using OR so it becomes either usernameInput or "Guest".
//     Log displayName.
let usernameInput = "";
let displayName = "Guest"
console.log()


/* =========================
   PART 6: MIXED PRACTICE (SAME LEVEL)
   ========================= */

// 20) Create variables:
//     items = 3
//     priceEach = 9.99
//     totalCost = items * priceEach
//     Log totalCost.
let item = 3;
let priceEach = 9.99;
console.log(item * priceEach);
//
//     Then convert totalCost into a string using String() and log the typeof.
let totalCost = String((item * priceEach));

// 21) Create variables:
//     enteredPin = "1234" (string)
//     correctPin = 1234 (number)
//     Log strict equality and loose equality comparisons.
let enteredPin = "1234";
let correctPin = 1234;
console.log(enteredPin === correctPin);
console.log(enteredPin == correctPin);

// 22) Create a variable points = 0.
//     Use ! to convert it into a boolean and log it.
//     Then log Boolean(points) too.
//     (Compare the outputs.)
let points = 0;
console.log(!points);

// 23) Create variables firstName = "Alice" and lastName = "Ng".
//     Use a template literal to log:
//     "Name: Alice Ng (length: X)"
//     (Use .length for the full name string you build.)
let firstName = "Alice";
let lastName = "Ng";
console.log(`Name: Alice Ng (length: X)`);
//console.log(.length);


// 24) Create two variables:
//     a = "5"
//     b = 5
//     Log the result of:
//     - a + b
//     - a - b
//     - a * b
//     - a / b
//     (This is about type coercion.)

let a = "5";
let b = 5;
console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);