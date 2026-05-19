const input = document.querySelector("#name-input");
const output = document.querySelector("#name-output");

const handlerInput = e => {
const userName = e.currentTarget.value.trim();

if (userName == "") output.textContent = "Anonymous";
else output.textContent = userName;
};

input.addEventListener("input", handlerInput);

