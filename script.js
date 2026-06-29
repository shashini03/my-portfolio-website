const button = document.getElementById("darkMode");

button.onclick = function(){

document.body.classList.toggle("dark");

if(button.innerHTML=="🌙")
button.innerHTML="☀️";
else
button.innerHTML="🌙";

}