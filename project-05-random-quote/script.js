let quotes = [
    "Success is not final, failure is not fatal.",
    "Dream big and dare to fail.",
    "Believe in yourself.",
    "Hard work beats talent.",
    "Never stop learning.",
    "Stay positive and keep moving forward."
];

function generateQuote() {

    let randomIndex = Math.floor(Math.random() * quotes.length);

    document.getElementById("quote").innerText = quotes[randomIndex];

}
