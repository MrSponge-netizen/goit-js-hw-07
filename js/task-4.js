const loginForm = document.querySelector(".login-form");
const email = loginForm.querySelector('input[type="email"]');
const password = loginForm.querySelector('input[type="password"]');
loginForm.addEventListener("submit", handleSubmit) ;

function handleSubmit(event)
{event.preventDefault();

    const form = event.target;

    const userEmail = form.elements.email.value.trim();
    const userPassword = form.elements.password.value.trim();

    if (userEmail == "" || userPassword == ""){
console.log('All form fields must be filled in');
return;
    }
    
const loginData = {
    "email": userEmail,
    "password": userPassword
}


console.log(loginData);

form.email.value = "";
form.password.value = "";
}
;