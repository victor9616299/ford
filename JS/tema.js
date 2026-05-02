document.addEventListener("DOMContentLoaded", () => {

let tema = localStorage.getItem("tema");

if (tema === "dark") {
document.body.classList.add("dark");
}

let escuro = document.body.classList.contains("dark");
document.getElementById("tema").innerText = escuro ? "🌙" : "☀️";

const form = document.getElementById("formAvaliacao");

form.addEventListener("submit", function(){

setTimeout(() => {
alert("Obrigado pela sua avaliação!😊");
form.reset();
}, 500);

});

});

function mudarTema(){
document.body.classList.toggle("dark");

let escuro = document.body.classList.contains("dark");
localStorage.setItem("tema", escuro ? "dark" : "light");

document.getElementById("tema").innerText = escuro ? "🌙" : "☀️";
}

function abrirAvaliacao() {
let box = document.getElementById("boxAvaliacao");
box.style.display = box.style.display === "block" ? "none" : "block";
}