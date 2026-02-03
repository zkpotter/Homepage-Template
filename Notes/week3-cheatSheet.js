/* =========================================================
   Week 3 JavaScript Cheat Sheet
   (Save as: week3-cheatsheet.js)
   ---------------------------------------------------------
   How to use:
   1) Include this file with <script src="week3-cheatsheet.js"></script>
   2) Open DevTools (F12) → Console.
   3) Uncomment example lines to see results.
   ========================================================= */

/* =========================
   FUNCTIONS (CORE)
   =========================
   - A function is a reusable block of code with its own scope.
   - Call it to run it. If you don’t call it, it won’t run.
   - Return ends the function and hands back a value.
*/

// Function Statement (HOISTED(can be called before function is created))

/* function statement syntax 
function functionName(parameters or placeholders){
code to run when the function is called
};
*/
function addNumbers() {
  return 5 + 5;
}
addNumbers();

function add(a, b) {
  return a + b;
}
console.log(add(2, 3)); // arguements or inputs for the parameters
console.log(add("Zach", " Potter"));

// Function Expression (NOT hoisted)
const multiply = function (a, b) {
  return a * b;
};
// console.log(multiply(3, 4)); // 12

// Parameters vs Arguments
function greet(name) {
  // name = parameter
  return `Hello, ${name}!`;
}
// console.log(greet("Alice"));      // "Alice" is an argument

// Return ends execution immediately
function firstEven(nums) {
  for (let n of nums) {
    if (n % 2 === 0) return n;
  }
  return null;
}
// console.log(firstEven([1,3,5,8,9])); // 8

/* =========================
   HOISTING (IMPORTANT)
   =========================
   - Function statements are hoisted.
   - Function expressions / arrow functions are NOT hoisted.
*/
// ok();                 // ✅ works (statement hoisted)
function ok() {
  /*...*/
}

// notOk();             // ❌ ReferenceError
const notOk = function () {
  /*...*/
};

/* =========================
   CALLBACKS
   =========================
   - A callback is a function passed into another function.
   - Used in array methods, event handlers, timers, etc.
*/

function doTwice(fn) {
  fn();
  fn();
}
// doTwice(() => console.log("Hi")); // "Hi" "Hi"

let inner = function () {
  console.log("inner 1");
};

let outer = function (callback) {
  console.log("outer 1");
  callback();
  console.log("outer 2");
};

outer(inner);

/* =========================
   ASYNCHRONY: setTimeout / setInterval
   =========================
   - setTimeout(fn, ms): run once after delay
   - setInterval(fn, ms): run repeatedly until cleared
Why do we need asynchronous functions:
   1. Fetching data from the server 
      a. Promises -> is an object or something that represents a value that will exisits in the future
      b. Async/ await
   2. Reading files
   3. Waiting for user input
   4. Timers (countdown, intervals)

async function: a function that returns a promise, and allows you to use the keyword "await"
   syntax: async function myFunction(){   };
   async function myFunction = async () => { };
*/

function wait(ms){
   return new Promise((resolve) => {
      setTimeout(() => {
         resolve("Done waiting")
      }, ms)
   })
};

async function run(){
   console.log("Start");

   const message = await wait(2000);
   console.log(message);

   console.log("End");
};
run();

let myInterval = setInterval(() => console.log("Tick"), 2500);
   // to stop setInterval, use clearInterval
setTimeout(() => {
   clearInterval(myInterval)
}, 10000);


// setTimeout() -> that takes a function(callback), and runs that function after a speificied time or delay
   // Syntax: setTimeout(function, delay is milliseconds)

console.log("Start");

setTimeout(() => console.log("This runs after 3 seconds"), 3000);
console.log("End")

let tick = 0;
const id = setInterval(() => {
  // console.log("tick", ++tick);
  if (tick >= 3) clearInterval(id); // stop after 3 times
}, 1000);

// setTimeout(() => console.log("Runs later"), 500);

/* =========================
   ARROW FUNCTIONS
   =========================
   - Shorthand for function expressions.
   - `param => expression` (implicit return)
   - `param => { statements; return value; }` (block body)
   if you only have a single parameter, you do not need the ()
   all you need is the => to create a function. 
   Everything right of the arrow is what is being returned without using the return keyword
   Need {} for a mutlti line arrow function and use the return keyword
*/

const square = (x) => x * x;
// console.log(square(5)); // 25

const toSentence = (first, last) => {
  const name = `${first} ${last}`;
  return `Hello, ${name}.`;
};
// console.log(toSentence("Martin", "Maldonado"));

// let contacts = [
//   {
//     name: "Maxwell Wright",
//     phone: "(0191) 719 6495",
//     email: "Curabitur.egestas.nunc@nonummyac.co.uk",
//   },
//   {
//     name: "Raja Villarreal",
//     phone: "0866 398 2895",
//     email: "posuere.vulputate@sed.com",
//   },
//   { name: "Helen Richards",
//     phone: "0800 1111", 
//     email: "libero@convallis.edu" },
// ];
// addNewContact
function addNewContact(array, name, phone, email){
   if(!name || !phone || !email){
      console.log("Please enter all required information")
      return;
   };
array.push({
   name: String(name), 
   phone: String(phone),
   email: String(email),
})
};

addNewContact(contacts, "Zach", "(123)-456-7890", "example@gmail.com")
console.log(contacts);

/*write a function called show Contact
   2 arguements, list of contact and index number of contact

function showContact(contactList, index){
   let myContact = contactList[index];
   if(index < 0 || index>= contactList.length){
      console.log("Error: Index number out of range of the array");
      return;
   }
   console.log(`Name: ${myContact.name}, Phone: ${myContact.phone}, Email: ${myContact.email}`)
};

showContact(contacts, 1);
*/

/* Write a function to show all contacts

function showAllContacts(contactList){
   for(let i of contactList){
   console.log(`Contacts ${i.name}, ${i.phone}, ${i.email}`);
   };
};

showAllContacts(contacts)
*/


/* =========================
   ARRAY METHODS (ESSENTIAL 5)
   =========================
   All take a callback with parameters like (value, index, array)
*/

// 1) forEach: iterate (no return) - takes a callback function to run at each element of that array
//console.log method for developers to use without changing anything
// const nums = [6, 4, 3, 2, 5, 1];
// nums.forEach(n => console.log(n));


const students = ["Alex", "Martin", "Sam"];
// students.forEach(students =>  console.log(`Hello, ${students}.`));

// 2) map: transform → new array
const doubled = nums.map((n) => n * 2);
console.log(doubled); // [12,8,6,4,10,2]

const taxed = nums.map(total => Number((total * 1.10).toFixed(2)))
console.log(taxed);

// 3) filter: keep items that pass condition
const evens = nums.filter((n) => n % 2 === 0);
console.log(evens); // [6,4,2]

const ages = [24, 19, 44, 39, 21];
const adults = ages.filter(ages => age >= 21);
console.log(adults);


// let contacts = [
//   {
//     name: "Maxwell Wright",
//     phone: "(0191) 719 6495",
//     email: "Curabitur.egestas.nunc@nonummyac.co.uk",
//     age: 24,
//   },
//   {
//     name: "Raja Villarreal",
//     phone: "0866 398 2895",
//     email: "posuere.vulputate@sed.com",
//     age: 15,
//   },
// //   {
// //    name: "Helen Richards",
// //    phone: "0800 1111", 
// //    email: "libero@convallis.edu".
// //    age: 50,
// // },
// ];

// const rentalAge = contacts.filter(a => a.age >= 25);
// console.log(rentalAge);

// 4) reduce: fold to a single value
const sum = nums.reduce((acc, n) => acc + n, 0); //0 is the starting value of thge accumilator, leave blank for 0
// console.log(sum); // 21

// 5) sort: order items (⚠️ mutates!)
// Default compares as strings; provide a compare fn for numbers:
// ... = spread operator
// nums.sort() would change the original array
// [...nums].sort() creates a new array
// !!! .sort() = converts the values into strings
const asc = [...nums].sort((a, b) => a - b);
const desc = [...nums].sort((a, b) => b - a);
console.log(asc, desc);

// Sort objects by key:
const users = [
  { name: "Martin", age: 33 },
  { name: "Bob", age: 44 },
  { name: "Stacy", age: 24 },
];
console.table(users.sort((a,b) => a.age - b.age));

/* BONUS: find / some / every */
const nums = [6, 4, 3, 2, 5, 1];
const found = nums.find((n) => n > 4); // first > 4
const anyEven = nums.some((n) => n % 2 == 0); // true if any
const allPos = nums.every((n) => n > 0); // true if all
console.log(found, anyEven, allPos);

/* =========================
   STRING & NUMBER QUICKIES
   ========================= */
const s = "Hello World";
// console.log(s.toLowerCase(), s.includes("World"), s.indexOf("o"));

const n = 12.3456;
// console.log(n.toFixed(2)); // "12.35"
// console.log(Number.isNaN(Number("abc"))); // true

/* =========================
   COMPARISONS & LOGIC
   =========================
   - Prefer strict equality (===, !==)
   - && and || short-circuit and return a value
*/

const age = 19;
const canVote = age >= 18 ? "Yes" : "No";
// console.log(canVote); // "Yes"

// Short-circuit defaults:
const inputName = "";
const displayName = inputName || "Guest";
// console.log(displayName); // "Guest"

/* =========================
   DOM BASICS (SELECT / CHANGE)
   =========================
   - These require a real HTML page with matching elements.
   - Uncomment if you have elements present in the DOM.
*/

// SELECT
// const title = document.getElementById("title");
// const firstPara = document.querySelector(".text");
// const allItems = document.querySelectorAll("li");

// CHANGE CONTENT
// if (title) title.textContent = "New Title";

// STYLES & CLASSES
// if (firstPara) {
//   firstPara.style.color = "skyblue";
//   firstPara.classList.add("highlight");
// }

// CREATE / APPEND
// const list = document.getElementById("list");
// if (list) {
//   const li = document.createElement("li");
//   li.textContent = "New Item";
//   list.appendChild(li);
// }

/* =========================
   EVENTS (INTERACTIVITY)
   =========================
   - addEventListener("event", handler)
   - handler can be a named function or an arrow function
*/

// const btn = document.getElementById("btn");
// if (btn) btn.addEventListener("click", () => alert("Clicked!"));

// Prevent form submit (stay on page):
// const form = document.getElementById("myForm");
// if (form) form.addEventListener("submit", (e) => {
//   e.preventDefault();
//   const value = form.querySelector("input")?.value || "";
//   console.log("Submitted:", value);
// });

/* =========================
   COMMON PATTERNS & PITFALLS
   =========================
   - Avoid mutating arrays while iterating; use map/filter.
   - Don’t forget `return` inside arrow function blocks.
   - `sort()` mutates the original array (clone with [...arr]).
   - Arrow functions don’t have their own `this` (lexical this).
*/

// Example: clone before sort
const original = [3, 2, 1];
const sortedClone = [...original].sort((a, b) => a - b);
// console.log(original, sortedClone);

/* =========================
   PRACTICE SNIPPETS (UNCOMMENT)
   ========================= */

// 1) Write a function that returns the average:
function average(arr) {
  if (!arr.length) return 0;
  const total = arr.reduce((acc, n) => acc + n, 0);
  return total / arr.length;
}
// console.log(average([10, 20, 30])); // 20

// 2) Use filter + map to get names of adults:
const people = [
  { name: "Ana", age: 17 },
  { name: "Luis", age: 21 },
  { name: "Mia", age: 19 },
];
// console.log(people.filter(p => p.age >= 18).map(p => p.name)); // ["Luis","Mia"]

// 3) Debounce (basic idea): wait until user stops typing
function debounce(fn, delay = 300) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), delay);
  };
}
// const onInput = debounce((v) => console.log("Search:", v), 300);
// onInput("w"); onInput("wa"); onInput("wat"); // only last runs

/* =========================
   QUICK GLOSSARY
   =========================
- Function Statement: `function f(){}` (hoisted)
- Function Expression: `const f = function(){}` (not hoisted)
- Arrow Function: `const f = x => x * 2`
- Callback: A function passed to another function
- setTimeout / setInterval: schedule tasks; clear with clearTimeout/clearInterval
- Array Helpers: forEach (iterate), map (transform), filter (keep), reduce (fold), sort (order)
- Event Listener: Runs when the event occurs (click, submit, input)
- Prevent Default: Keep the browser from doing its default action
*/

/* =========================================================
   End of Week 3 Cheat Sheet
   ========================================================= */
