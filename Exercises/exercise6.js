/* =========================================================
   EXERCISES — OBJECT UTILITIES, BREAK / CONTINUE, NESTED LOOPS,
               BASIC ARRAY METHODS
   - NO functions
   - Use console.log to check your work
   - Follow the instructions exactly
   ========================================================= */


/* =========================
   SECTION 1: OBJECT UTILITIES (WARM-UP)
   ========================= */

// 1) Create an object called user with keys:
//    name, age, email
//    Use Object.keys to log all keys
let user = {
   name: "Zach",
   age: "24",
   email: "zach@gmail.com",
};
console.log(Object.keys(user));



// 2) Using the same user object,
//    use Object.values to log all values
console.log(Object.values(user));



// 3) Using the same user object,
//    use Object.entries to log all key-value pairs
console.log(Object.entries(user));



// 4) Create an object called settings with keys:
//    theme, language
//    Freeze the object using Object.freeze
//    Try changing one value and console.log the object
let settings = {
   theme: "light",
   language: "en",
};
Object.freeze(settings);
settings.theme = "dark";
console.log(settings);



// 5) Create an object called profile with keys:
//    name, role
//    Seal the object using Object.seal
//    Change the role value and console.log the object
let profile = {
   name: "Zach",
   role: "student",
};
Object.seal;(profile);
profile.role = "admin";
console.log(profile);



/* =========================
   SECTION 2: BREAK (STOP A LOOP EARLY)
   ========================= */

// 6) Use a for loop to log numbers 0–9
//    Stop the loop when the number is 4 using break




// 7) Given this array, stop looping when you see "Felix"
let names = ["Martin", "Felix", "Alice", "Bob"];
// Use break
for (let i = 0; i < 5; i++) {
   if (i === 1) break;
};
console.log(names);




/* =========================
   SECTION 3: CONTINUE (SKIP AN ITEM)
   ========================= */

// 8) Use a loop to log numbers 1–10
//    Skip the number 5 using continue
let values = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
for (let i = 0; i < values.length; i++) {
   if (i === 4) continue;
};
console.log(values);



// 9) Given this array, skip logging "Cable"
let products = ["TV", "Cable", "PS5", "Laptop"];
// Use continue
for (let i = 0; i < products.length; i++) {
   if (i === 1) continue;
}
console.log(products);



/* =========================
   SECTION 4: NESTED LOOPS (INTRO)
   ========================= */

// 10) Use nested loops to log pairs:
//     (0,0) (0,1)
//     (1,0) (1,1)
function nested{
const pairs = [];
for (let i = 0; i < 2; i++) {
   for (let z = 0; z < 2; z++) {
      pairs.push({i, z});
   }
}
}
console.log(nested);



// 11) Given this array of arrays,
//     log each number
let matrix = [
  [1, 2],
  [3, 4],
  [5, 6]
];




// 12) Given this array of objects,
//     log each student name and grade
let students = [
  { name: "Alice", grade: 90 },
  { name: "Bob", grade: 78 },
  { name: "Charlie", grade: 85 }
];




/* =========================
   SECTION 5: ARRAY METHODS (BASIC USE)
   ========================= */

// 13) Create two arrays of names.
//     Combine them using concat and log the result




// 14) Given this array, remove the last item using pop
let colors = ["red", "blue", "green"];




// 15) Given this array, add two items to the end using push
let animals = ["dog", "cat"];




// 16) Given this array, remove the first item using shift
let cities = ["Tokyo", "Paris", "Chicago"];




// 17) Given this array, add an item to the beginning using unshift
let foods = ["pizza", "taco"];




/* =========================
   SECTION 6: SLICE / SPLICE (VERY BASIC)
   ========================= */

// 18) Use slice to copy the last two items into a new array
let numbers = [10, 20, 30, 40, 50];




// 19) Use splice to remove one item from index 1
let letters = ["a", "b", "c", "d"];




// 20) Use indexOf to find the index of "JS"
let skills = ["HTML", "CSS", "JS", "Python"];
