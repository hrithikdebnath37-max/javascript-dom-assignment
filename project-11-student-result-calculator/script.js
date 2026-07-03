function calculateResult() {

    let bangla = Number(document.getElementById("bangla").value);
    let english = Number(document.getElementById("english").value);
    let math = Number(document.getElementById("math").value);
    let science = Number(document.getElementById("science").value);
    let ict = Number(document.getElementById("ict").value);

    let total = bangla + english + math + science + ict;

    let average = total / 5;

    let grade;

    if (average >= 80) {
        grade = "A+";
    }
    else if (average >= 70) {
        grade = "A";
    }
    else if (average >= 60) {
        grade = "A-";
    }
    else if (average >= 50) {
        grade = "B";
    }
    else if (average >= 40) {
        grade = "C";
    }
    else if (average >= 33) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    document.getElementById("total").innerHTML =
        "Total : " + total;

    document.getElementById("average").innerHTML =
        "Average : " + average.toFixed(2);

    document.getElementById("grade").innerHTML =
        "Grade : " + grade;

}