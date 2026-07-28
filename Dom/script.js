// Updating the title
let maintitle = document.querySelector("#maintitle");
maintitle.textContent = "Updated DOM Manipulation Title";

// updating inner html, the content is the id and the p after it allow
// specific selection within the body
let content = document.querySelector("#content p");
content.innerHTML = "This is <strong>Updated paragraph</strong>";

// Creating a new item then appending to existing list
let newList = document.createElement("li");
newList.textContent = "item 4";
let myList = document.querySelector("#myList");
myList.appendChild(newList);

// Removing item from the list
let list = document.querySelector("#myList");
let firstItem = list.firstElementChild;
list.removeChild(firstItem);

// changing color
let title = document.querySelector("#maintitle");
title.style.color = "red";
