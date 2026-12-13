function checkResponse() {
    var response = document.getElementById('response').value;
    if (response === "banana") {
        document.getElementById("result").innerHTML = "Correct!";
    }
    else {
        document.getElementById("result").innerHTML = "Try again!";
    }
}
