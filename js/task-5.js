function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const button = document.querySelector("button.change-color");
const body = document.querySelector("body");
const backgroundColor = document.querySelector("span.color");
button.addEventListener("click", clickHandler);
function clickHandler(event){
  const newColor = getRandomHexColor();
 body.style.backgroundColor = newColor;
 backgroundColor.textContent = newColor;
}