function showPreview() {

    let input = document.getElementById("inputText").value;

    let preview = document.getElementById("preview");

    if (input == "") {

        preview.innerHTML = "Your text will appear here...";

    }

    else {

        preview.innerHTML = input;

    }

}