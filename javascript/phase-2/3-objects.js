// What is object? Object is a collection of related properties and/or methods
//                 Can represent as a real world objects (place, people, product)
//                 object = {key: value, function(){}}

// For example, people can have thier propeties and have action to do.

// Create object
person1 = {
  firstName: "Srin",
  lastName: "Naravuoch",
  age: 21,
  isEmployed: true,
  sayHello: function () {
    console.log("Hello, I'm Srin Naravuoch!");
  },
  sayBye: () => {
    console.log("Goodbye!");
  },
};

person2 = {
  firstName: "Cristiano",
  lastName: "Ronaldo",
  age: 41,
  isEmployed: true,
  sayHello: function () {
    console.log("Hey, I'm Cristiano Ronaldo... SUI!!!");
  },
  sayBye: () => {
    console.log("Goodbye!");
  },
};

// Access object
console.log(person1.firstName);
console.log(person1.lastName);
console.log(person1.age);
console.log(person1.isEmployed);

console.log(person2.firstName);
console.log(person2.lastName);
console.log(person2.age);
console.log(person2.isEmployed);

person1.sayHello();
person2.sayHello();

person1.sayBye();
person2.sayBye();

// Array of objects
const users = [
  { name: "John", age: 18, country: "England" },
  { name: "Ronaldo", age: 41, country: "Portugarl" },
  { name: "Wuoch", age: 21, country: "Cambodia" },
  { name: "Yong", age: 22, country: "Cambodia" },
  { name: "Lilay", age: 30, country: "China" },
];

// Acess to object
console.log(users[0].age);

// Add new object to array
users.push({ name: "Zilong", age: 18, country: "Taiwan" });
console.log(users);

// Remove object from array
users.pop();
console.log(users);

users.splice(3, 1); // Remove Yong
console.log(users);

// Loop objects
users.forEach((user) => console.log(user.country));

// Map
const userNames = users.map((user) => user.name);
const userAges = users.map((user) => user.age);
const userCountries = users.map((user) => user.country);

console.log(userNames);
console.log(userAges);
console.log(userCountries);

// Filter
const greaterThanTwen = users.filter((user) => user.age > 20);
const lowerThanTwen = users.filter((user) => user.age < 20);
const englandUsers = users.filter((user) => user.country === "England");

console.log(greaterThanTwen);
console.log(lowerThanTwen);
console.log(englandUsers);

// Reduce
const maxAge = users.reduce((max, next) => (next.age > max.age ? next : max));
const minAge = users.reduce((min, next) => (next.age < min.age ? next : min));

console.log(maxAge);
console.log(minAge);

// Nested Object is object inside its parent object.

// It allow complex data structure from real world.
// It enclosed by its parent.

// addToCard{mouse{}, keyboard{}, monitor{}}

let player = {
  name: "Srin Naravuoch",
  age: 21,
  isStudent: true,
  address: {
    street: "99B",
    village: "Boeng Salang",
    city: "Phnom Penh",
  },
};

for (let property in player.address) {
  console.log(player.address[property]);
}
