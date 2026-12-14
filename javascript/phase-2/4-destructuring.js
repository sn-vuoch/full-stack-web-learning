// Destructuring = extract value from array or object,
//                 Then assign that extracted value to variable in convienent way.
// [] = to perform array destructuring.
// {} = to perform object destructuing.

// Example 1: Swap value of two variables
let a = 5;
let b = 10;

[a, b] = [b, a];
console.log(a);
console.log(b);

// Example 2: Swap array element in an array
let rgb = ["red", "green", "blue", "white", "black"];

// [rgb[0], rgb[4]] = [rgb[4], rgb[0]];

console.log(rgb);

// Example 3: Assign array element to varaibles
let [firstColor, secondColor, thirdColor, ...extraColors] = rgb;

console.log(firstColor);
console.log(secondColor);
console.log(thirdColor);
console.log(extraColors);

// Example 4: Extract values from an object.
let person1 = {
  firstName: "Srin",
  lastName: "Naravuoch",
  age: 21,
  isEmployed: true,
};

let person2 = {
  firstName: "Chheng",
  lastName: "Vanleap",
  age: 21,
};

const { firstName, lastName, age, isEmployed = false } = person1;

console.log(firstName);
console.log(lastName);
console.log(age);
console.log(isEmployed);

// Example 5: Destructure in function paramenter
function displayPerson({ firstName, lastName, age, isEmployed = false }) {
  console.log(`Name: ${firstName} ${lastName}`);
  console.log(`Age: ${age}`);
  console.log(`isEmployed: ${isEmployed}`);
}

let person3 = {
  firstName: "Khun",
  lastName: "Bunyong",
  age: 22,
  isEmployed: true,
};

let person4 = {
  firstName: "Chea",
  lastName: "Oudom",
  age: 21,
};

displayPerson(person4);
