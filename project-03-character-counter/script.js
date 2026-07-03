const text = document.getElementById("text");
const charCount = document.getElementById("charCount");
const wordCount = document.getElementById("wordCount");

text.addEventListener("input", updateCount);

function updateCount() {

    let value = text.value;

    // Character Count
    charCount.innerText = value.length;

    // Word Count
    let words = value.trim();

    if (words === "") {
        wordCount.innerText = 0;
    } else {
        wordCount.innerText = words.split(/\s+/).length;
    }

}