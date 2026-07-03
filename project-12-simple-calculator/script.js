function calculate() {

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    let addition = num1 + num2;
    let subtraction = num1 - num2;
    let multiplication = num1 * num2;

    let division;

    if (num2 == 0) {
        division = "Cannot Divide by 0";
    }
    else {
        division = num1 / num2;
    }

    document.getElementById("add").innerHTML =
        "Addition : " + addition;

    document.getElementById("sub").innerHTML =
        "Subtraction : " + subtraction;

    document.getElementById("mul").innerHTML =
        "Multiplication : " + multiplication;

    document.getElementById("div").innerHTML =
        "Division : " + division;

}