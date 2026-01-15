const button = document.getElementById("btn");
const list = document.getElementById("list");

button.addEventListener("click", function(){
    const li = document.createElement("li");
    li.textContent = "New Item";
    list.appendChild(li);
});


