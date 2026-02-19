const form = document.getElementById("registerForm");

form.addEventListener("submit", function(e){
    e.preventDefault();

    let isValid = true;

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    clearErrors();

    // Name validation
    if(name.value.trim() === ""){
        showError(name,"Name is required");
        isValid = false;
    }

    // Email validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(email.value.trim() === ""){
        showError(email,"Email is required");
        isValid = false;
    }
    else if(!email.value.match(emailPattern)){
        showError(email,"Enter valid email");
        isValid = false;
    }

    // Password validation
    if(password.value === ""){
        showError(password,"Password required");
        isValid = false;
    }

    // Confirm password
    if(confirmPassword.value === ""){
        showError(confirmPassword,"Confirm your password");
        isValid = false;
    }
    else if(password.value !== confirmPassword.value){
        showError(confirmPassword,"Passwords do not match");
        isValid = false;
    }

    if(isValid){
        alert("Registration Successful 🎉");
        form.reset();
    }
});

function showError(input,message){
    const small = input.nextElementSibling;
    small.textContent = message;
}

function clearErrors(){
    document.querySelectorAll(".error").forEach(el => el.textContent="");
}
