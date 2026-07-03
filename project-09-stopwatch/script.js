let seconds = 0;

let minutes = 0;

let hours = 0;

let timer = null;



function updateDisplay() {

    let h = hours < 10 ? "0" + hours : hours;

    let m = minutes < 10 ? "0" + minutes : minutes;

    let s = seconds < 10 ? "0" + seconds : seconds;

    document.getElementById("display").innerHTML = h + " : " + m + " : " + s;

}



function runWatch() {

    seconds++;



    if (seconds == 60) {

        seconds = 0;

        minutes++;

    }



    if (minutes == 60) {

        minutes = 0;

        hours++;

    }



    updateDisplay();

}



function startWatch() {

    if (timer != null) {

        return;

    }



    timer = setInterval(runWatch, 1000);

}



function stopWatch() {

    clearInterval(timer);

    timer = null;

}



function resetWatch() {

    clearInterval(timer);

    timer = null;



    seconds = 0;

    minutes = 0;

    hours = 0;



    updateDisplay();

}