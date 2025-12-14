
// Level 1: Basic
// Declare a variable myName and assign your name. Print it.
// Declare a variable age and assign your age. Print: "I am ___ years old"
// Declare a variable isStudent and assign true or false. Print it.

// Answers:
var myName = "Blessing";
console.log(myName);

var age = 20;
console.log(`I am ${age} years old`);

var isStudent = true;
console.log(isStudent);


// Level 2: Intermediate
//  Store a string in a variable and combine it with another string using +. Print the
// result.
//  Store your birth year and the current year in variables. Calculate your age and
// print it.
// Answers:
var myName = "Ene";
var greeting = `Hello, my name is ${myName}`;
console.log(greeting);

var birthYear = 2003;
var currentYear = 2025;
var calculateAge = currentYear - birthYear;
console.log(`I am ${calculateAge} years old.`);


// Level 3: Challenge
//  Create a variable favoriteFruit and assign a fruit. Then:
//  Change it to another fruit.
//  Print: "I like ___ and now I prefer ___."
//  Declare a constant pi = 3.14159. Try to reassign it. What happens? Explain why.
// Answers:
var favoriteFruit = "Orange";
favoriteFruit = "Mango";
console.log(`I like ${favoriteFruit} and now I prefer ${favoriteFruit}.`);

// const pi = 3.14159;
// const pi = 3.33; 
// This will cause an error because constants cannot be redecleared.
// pi = 3.14; // This will cause an error because constants cannot be reassigned.


// MODULE 3 — Operators
// Exercises
// Level 1: Basic Arithmetic
// Add, subtract, multiply, and divide two numbers. Print each result.
var num1 = 15;
var num2 = 5;
console.log(num1 + num2);
console.log(num1 - num2);
console.log(num1 * num2);
console.log(num1 / num2);

// Find the remainder when 25 is divided by 4. Print it.
var remainder = 25 % 4;
console.log(remainder);

//  Level 2: Comparison Operators
//  Create a = 10 and b = 20. Compare them using >, <, ==, and ===. Print results.
var a =10;
var b =20;
console.log(a > b);
console.log(a < b);
console.log(a == b);
console.log(a === b);

//  Compare "10" (string) and 10 (number) using == and ===. Explain the difference.
console.log("10" == 10);  // true because == does type coercion
console.log("10" === 10); // false because === checks for both value and type

//  Level 3: Logical Operators
//  Create isSunny = true and hasUmbrella = false. Print:
// isSunny && hasUmbrella
// isSunny || hasUmbrella
// !isSunny
var isSunny = true;
var hasUmbrella = false;
console.log(isSunny && hasUmbrella);
console.log(isSunny || hasUmbrella);
console.log(!isSunny);

// Check if a number is positive AND even. Print "Number is positive and even" if true.
var number = 8;
if (number > 0 && number % 2 === 0) {
    console.log("Number is positive and even");
}

// LEVEL 4: CHALLENGE
// Ask the user for their age using prompt(). Check if they are teenagers (13–19).
// Print a message accordingly.

var userAge = prompt("What is your age?");
if (userAge >= 13 && userAge <= 19) {
    console.log("You are a teenager.");
} else {
    console.log("You are not a teenager.");
}

// Check if a number is between 10 and 20 OR divisible by 5. Print the result.
var num = 15;
if ((num >=10 && num <= 20) || (num % 5 === 0)) {
    console.log("The number is between 10 and 20 or divisible by 5.");
} else {
    console.log("The number does not meet the criteria.");
}