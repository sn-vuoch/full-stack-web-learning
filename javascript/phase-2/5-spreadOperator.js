// What is spead operator? = allows iterable such as array or string
//                           to be expanded into seperate elements.
//                           unpacked the elements.
// Example 1: Array manipulation
let numbers = [1, 2, 3, 4, 5];

let maximum = Math.max(...numbers);
let minimum = Math.min(...numbers);

console.log(maximum);
console.log(minimum);

// Example 2: String manipulation
let username = "Wuoch369";
let letters = [...username].join("-");

console.log(letters);

// Example 3: Shallow array copying
let students = ["Dara", "Sophea", "Kim"];

let copyStudent = [...students];

console.log(students);
console.log(copyStudent);

// Example 4: Combine two array or add other element
let asian = ["Cambodia", "Vietnam", "Laos"];
let eroupe = ["France", "Turkey", "Spain"];

let allCountries = [...asian, ...eroupe, "Italy", "Germany"];

console.log(allCountries);
