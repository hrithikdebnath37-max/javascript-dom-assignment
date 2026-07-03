function togglePassword() {

    let password = document.getElementById("password");
    let button = document.getElementById("btn");

    if (password.type === "password") {

        password.type = "text";
        button.innerHTML = "Hide Password";

    } else {

        password.type = "password";
        button.innerHTML = "Show Password";

    }

}