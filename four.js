const head = document.getElementById("heading");
const button =document.getElementById("btn");
const ol = document.getElementsByClassName("list");
const divs= document.getElementsByTagName("div");
const paras =document.getElementsByTagName("p");
const para = paras[0]; 
const body = document.getElementsByTagName("body")[0];



button.addEventListener("click", function(){
    head.style.color="white";
    head.style.textAlign="center";
    head.style.textDecoration="underline";

     const p = document.createElement("p");
     p.textContent = "Web development is the process of creating and maintaning wwebsites and web applications for the internet.";
     divs[0].appendChild(p);
     p.style.color="white";
     p.style.textAlign="center";

     ol[0].style.fontSize = "40px";
     ol[0].style.color="rgba(8, 152, 88, 1)";



    para.style.fontStyle = "italic";
    para.style.fontWeight = "bold"; 

    button.style.color="blue";


    body.style.backgroundImage = "url('C:/Users/Admin/OneDrive/Desktop/HiLCoE/DOM part1/pic.jpg')"; 
     /*body.style.backgroundImage = "linear-gradient(rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.5)), url('pic.jpg')";*/
    body.style.backgroundSize = "cover"; 
    body.style.backgroundRepeat = "no-repeat";
  


});
