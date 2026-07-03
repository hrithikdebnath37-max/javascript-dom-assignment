let randomNumber = Math.floor(Math.random() * 100) + 1;

function checkGuess() {

    let guess = Number(document.getElementById("guess").value);

    let message = document.getElementById("message");

    if (guess === randomNumber) {

        message.innerHTML = "🎉 Correct! You Win.";

    }

    else if (guess < randomNumber) {

        message.innerHTML = "📉 Too Low! Try Again.";

    }

    else {

        message.innerHTML = "📈 Too High! Try Again.";

    }

}