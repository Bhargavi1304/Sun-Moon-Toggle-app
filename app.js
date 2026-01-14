// Select body and image
const body = document.body;
const sunImg = document.getElementById("sunny");

function lightMode() {
    body.style.backgroundColor = "#f4f4f4"; // light background
    body.style.color = "#121212"; // dark text
    sunImg.src = "./images/sunny.png"; // optional: keep sunny image
}

function darkMode() {
    body.style.backgroundColor = "#121212"; // dark background
    body.style.color = "#f4f4f4"; // light text
    sunImg.src = "./images/moon.png"; // optional: change image to moon
}
