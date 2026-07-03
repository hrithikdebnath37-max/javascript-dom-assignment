function generatePassword() {

    let characters =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

    let password = "";

    let passwordLength = 12;

    for (let i = 0; i < passwordLength; i++) {

        let randomIndex = Math.floor(Math.random() * characters.length);

        password += characters[randomIndex];

    }

    document.getElementById("password").value = password;

}