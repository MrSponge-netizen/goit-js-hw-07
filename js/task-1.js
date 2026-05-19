const list = document.querySelector("#categories");
const categories = list.querySelectorAll("li.item");
console.log("Number of categories: " + categories.length);
//categories.map((cat) => {console.log(cat.querySelector(h2).textContent)});
categories.forEach(cat => {
    console.log("Category: " + cat.querySelector("h2").textContent);
    console.log("Elements: " + cat.querySelectorAll("li").length);
});