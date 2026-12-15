// What is JSON? = JavaScript Object Notation, is a inter-change format.
//                 Used for exhange data between a server and a web application.
//                 JSON fils {"key": value} OR ["value1", "value2", "value3"]

// JSON.stringify() = Convert from a JS object to JSON string.
// JSON.parse() = Convert from a JSON string to a JS object.

let jsonNamesString = `["Vuoch", "Patrick", "Ronaldo"]`;
let jsonPersonString = `{"name":"Srin Naravuoch","age":21,"gender":"male"}`;
let jsonPeopleString = `[{"name":"Srin Naravuoch","age":21,"gender":"male"},{"name":"Khun Bunyong","age":22,"gender":"male"},{"name":"Chea Oudom","age":23,"gender":"male"}]`;

const names = ["Vuoch", "Patrick", "Ronaldo"];
const person = {
  name: "Srin Naravuoch",
  age: 21,
  gender: "male",
};
const people = [
  {
    name: "Srin Naravuoch",
    age: 21,
    gender: "male",
  },
  {
    name: "Khun Bunyong",
    age: 22,
    gender: "male",
  },
  {
    name: "Chea Oudom",
    age: 23,
    gender: "male",
  },
];

// Convert from JS object to JSON string
const jsonNames = JSON.stringify(names);
const jsonPerson = JSON.stringify(person);
const jsonPeople = JSON.stringify(people);

console.log(jsonNames);
console.log(jsonPerson);
console.log(jsonPeople);

// Convert from JSON String to JS Object
const namesJS = JSON.parse(jsonNamesString);
const personJS = JSON.parse(jsonPersonString);
const peopleJS = JSON.parse(jsonPeopleString);

console.log(namesJS);
console.log(personJS);
console.log(peopleJS);
