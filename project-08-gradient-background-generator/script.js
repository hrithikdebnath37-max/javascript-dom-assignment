function randomColor() {

    let letters = "0123456789ABCDEF";

    let color = "#";

    for (let i = 0; i < 6; i++) {

        color += letters[Math.floor(Math.random() * 16)];

    }

    return color;

}



function changeGradient() {

    let color1 = randomColor();

    let color2 = randomColor();

    let gradient = "linear-gradient(to right, " + color1 + ", " + color2 + ")";



    document.body.style.background = gradient;

    document.getElementById("code").innerHTML = gradient;

}