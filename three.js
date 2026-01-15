const button =document.getElementById("btn");
const para = document.getElementById("par");
const head = document.getElementById("main");

let isGrey = false;

button.addEventListener("click", function () {
    head.textContent = "Hello, DOM!";
    para.style.color = "blue";

    const p = document.createElement("p");
    p.textContent = "This is a new paragraph added via JavaScript.";
    para.appendChild(p);

    document.body.style.backgroundColor = isGrey ? "white" : "lightgrey";
    isGrey = !isGrey; 
});
