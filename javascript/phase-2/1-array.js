// What is array? Array is a variable like structure that can hold value more than 1 value.
// Create array
let fruits = ["coconut", "mango", "banana"];

// Access array
console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);

// Update array
fruits[0] = "orange";
console.log(fruits);

// Add new array to last element
fruits[3] = "apple";
console.log(fruits);

// Array add or delete method
// Add to last element
fruits.push("papaya");
console.log(fruits);

// Remove from last element
fruits.pop();
console.log(fruits);

// Add to first element
fruits.unshift("grape");
console.log(fruits);

// Remove from first element
fruits.shift();
console.log(fruits);

// Length of array
let arrayLength = fruits.length;
console.log(arrayLength);

// Find index based on value
let foundIndex = fruits.indexOf("banana");
console.log(foundIndex);
// If value doesn't match, it will return -1.
console.log(fruits.indexOf("watermelon"));

// Loop through array
for (let i = 1; i < fruits.length; i += 2) {
  console.log(fruits[i]);
}

for (let i = fruits.length - 1; i >= 0; i--) {
  console.log(fruits[i]);
}

// Enhanced for loop
for (let fruit of fruits) {
  console.log(fruit);
}

// Sort array
fruits.sort();
console.log(fruits);

// To reverse, using keyword reverse
fruits.reverse();
console.log(fruits);
