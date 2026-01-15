const button = document.getElementById("btn");
const para = document.getElementById("par");

button.addEventListener("click", function(){
    para.textContent = "paragrpagh updated";
    para.style.color = "green";
});