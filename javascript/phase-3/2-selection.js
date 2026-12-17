// What is element selection? = method that target and manipulate HTML element.
//                              They allow to select one or many HTML elements from DOM.

// 1. document.getElementById = Element or Null
// 2. document.getElementsByClassName = HTML collection
// 3. document.getElementsTagName = HTML collection
// 4. document.querySelector = First element or Null
// 5. doucment.querySelectorAll = NodeLists

// 1.
const myPara = document.getElementById("my-para");
myPara.style.backgroundColor = "red";
myPara.style.textAlign = "center";

// 2.
const fruits = document.getElementsByClassName("fruit");
// fruits[2].style.backgroundColor = "blue";

// for (let fruit of fruits) {
//   fruit.style.backgroundColor = "blue";
// }

// For HTML collector, it doesn't have for each method but
// we can convert it to a new array by using Array.from()

Array.from(fruits).forEach((fruit) => {
  fruit.style.backgroundColor = "orange";
});

// 3.
const h4Elements = document.getElementsByTagName("h4");
const liElments = document.getElementsByTagName("li");

h4Elements[1].style.backgroundColor = "green";
liElments[0].style.backgroundColor = "pink";

// for (let h4Element of h4Elements) {
//   h4Element.style.backgroundColor = "blue";
// }

// for (let liElement of liElments) {
//   liElement.style.backgroundColor = "green";
// }

Array.from(h4Elements).forEach(
  (h4Element) => (h4Element.style.backgroundColor = "blue"),
);

Array.from(liElments).forEach(
  (liElment) => (liElment.style.backgroundColor = "green"),
);

console.log(h4Elements);

// 4.
const firstFruit = document.querySelector(".fruit");
firstFruit.style.backgroundColor = "lightgreen";

console.log(firstFruit.textContent);

// 5.
const animals = document.querySelectorAll("li");

animals.forEach((animal) => {
  animal.style.textAlign = "center";
});

console.log(animals[5].textContent);
