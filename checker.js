// Import readline-sync for user input
const readline = require('readline-sync');

// Ask user for a word or phrase
let userInput = readline.question("Enter a word or phrase: ");

// Ask user for an index number
let index = readline.questionInt("Enter an index number: ");

// Access the character using bracket notation
let character = userInput[index];

// Print the result
console.log("Character at index " + index + " is: " + character);