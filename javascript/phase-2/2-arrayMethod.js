// map, filter, find, reduce, forEach

// What is map? Map is an array method that accept callback and apply that function to each element of array then return a new array.
// Example 1: Calulate sqaure and cube
const numbers = [1, 2, 3, 4, 5];
let sqaure = numbers.map(square);
let cubeNumber = numbers.map(cube);

console.log(sqaure);
console.log(cubeNumber);

function square(element) {
  return Math.pow(element, 2);
}

function cube(element) {
  return Math.pow(element, 3);
}

// Example 2: Transform name to uppercase and lowercase
const students = ["Vuoch", "Dom", "Yong", "Thida"];
const studentsUpper = students.map(toUpper);
const studentsLower = students.map(toLower);

console.log(studentsUpper);
console.log(studentsLower);

function toUpper(element) {
  return element.toUpperCase();
}

function toLower(element) {
  return element.toLowerCase();
}

// Example 3: Format date
const dates = ["2024-1-10", "2025-2-20", "2026-3-30"];
const formatedDates = dates.map(formateDates);

console.log(formatedDates);

function formateDates(element) {
  const parts = element.split("-");
  return `${parts[1]}/${parts[2]}/${parts[0]}`;
}

// What is filter? Filter is an array method that create a new array by filtering out elements.
// Example 1: Filtering even and odd numbers
const orderNumbers = [1, 2, 3, 4, 5, 6, 7];
const evenNumbers = orderNumbers.filter(isEven);
const oddNumbers = orderNumbers.filter(isOdd);

console.log(evenNumbers);
console.log(oddNumbers);

function isEven(element) {
  return element % 2 === 0;
}

function isOdd(element) {
  return element % 2 !== 0;
}

// Example 2: Filtering adults and childs
const ages = [14, 17, 16, 18, 19, 20, 21, 21, 50];
const adults = ages.filter(isAdult);
const childs = ages.filter(isChild);

console.log(adults);
console.log(childs);

function isAdult(element) {
  return element >= 18;
}

function isChild(element) {
  return element < 18;
}

// Example 3: Filtering short and long words
const fruits = ["apple", "strawberry", "mango", "pomegranate", "kiwi"];
const shortWords = fruits.filter(isShortWord);
const longWords = fruits.filter(isLongWord);

console.log(shortWords);
console.log(longWords);

function isShortWord(element) {
  return element.length <= 6;
}

function isLongWord(element) {
  return element.length > 6;
}

// What is reduce? Reduce is an array method that reduce elements of an array to a single value.
// Example 1: Get total spending
const spending = [5, 10, 40, 35, 10];
const total = spending.reduce(sum);

console.log(`$${total.toFixed(2)}`);

function sum(accumalator, element) {
  return accumalator + element;
}

// Exampel 2: Get max value and min value
const grades = [40, 50, 90, 76, 89];
const maximum = grades.reduce(getMax);
const minimum = grades.reduce(getMin);

console.log(maximum);
console.log(minimum);

function getMax(previous, next) {
  return Math.max(previous, next);
}

function getMin(previous, next) {
  return Math.min(previous, next);
}

// What is foor each? For each is an array method that accept callback and apply that function to each element then return undefined.
const proteins = ["chicken breast", "milk", "tofu", "salmon"];

/*
Syntax: array.forEach((element, index, array)) {

}
*/

// Basic interation
proteins.forEach((element) => {
  console.log(element);
});

// Accessing index
proteins.forEach((element, index) => {
  console.log(`${index}: ${element}`);
  if (index === 0) {
    console.log("I love cicken breast so much!!!");
  }
});

// Update external value
const randomNum = [2, 3, 4, 1, 9];
let totalNum = 0;

randomNum.forEach((num) => {
  totalNum += num;
});

console.log(totalNum);

// What is find? Find is an array method that search in array and find the first element that true for function condition provided. If condition doesn't match, it will return underfined. It doesn't affect to original array.
// Example 1: Finding number in array
const myNumbers = [10, 2, 4, 11, 50, 43];

const found = myNumbers.find((element) => element > 10);
console.log(found);

// Example 2: Finding object in array
const users = [
  {
    id: 1,
    name: "Vuoch",
  },
  { id: 2, name: "Tom" },
  { id: 3, name: "John" },
];

console.log(users.find((user) => user.id === 3));
