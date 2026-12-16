// What is DOM? = Document Object Model is a object{} represent
//                a page that you see on the web broswer, it also
//                provides an API to interact with it.
//                Web browser constructs a DOM when it loads HTML elements,
//                all elements structure tree-like representation.

//                JavaScript can access DOM dynamically to change content, structure and style of the web page.
document.title = "DOM";
console.dir(document);

const username = "Wuoch";
const welcomeMsg = document.getElementById("welcome-msg");

welcomeMsg.textContent += username === "" ? " Guest" : " " + username;
