// Add content to body
const body = document.body;
body.append("Hello");

// Create element
const divElement = document.createElement("div");
const emElement = document.createElement("em");

// Modifies text element
// using innerText or textContent
const box = document.querySelector(".box");

console.log(box.textContent);
console.log(box.innerText);

// divElement.textContent = "Good morning!";
// body.append(divElement);

// Modifies HTML element
// using innerHTML but it has a huge risk security.
divElement.innerHTML = "<strong>Good morning!\n</strong>";
emElement.textContent = "I'm italic style";
divElement.append(emElement);
body.append(divElement);

// Remove element
box.remove();
// body.append(box);

// Modifies element attribute
const h2Element = document.querySelector("h2");
const helloText = document.querySelector("#hello");
const globalText = document.querySelector("#global");

console.log(helloText.setAttribute("id", "hello-msg"));
globalText.removeAttribute("title");

// Modifies class
const myPara = document.querySelector(".class-1");

myPara.classList.toggle("class-2");

// Style
myPara.style.color = "red";
myPara.style.backgroundColor = "black";
