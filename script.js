function showMessage(){
alert("Welcome to my Portfolio Website!");
}

function openModal(){
document.getElementById("aboutModal").style.display="flex";

let skills = document.querySelectorAll(".skill-fill");

skills.forEach(function(skill){
let width = skill.getAttribute("data-width");
skill.style.width = width;
});
}

function closeModal(){
document.getElementById("aboutModal").style.display="none";
}

function openVideo(video){
document.getElementById("videoModal").style.display="flex";

let vid = document.getElementById("projectVideo");
vid.src = video;
vid.play();
}

function closeVideo(){

let vid = document.getElementById("projectVideo");

vid.pause();
vid.currentTime = 0;

document.getElementById("videoModal").style.display="none";

}

window.addEventListener("scroll", reveal);

function reveal(){

let reveals = document.querySelectorAll(".reveal");

for(let i=0;i<reveals.length;i++){

let windowHeight = window.innerHeight;
let elementTop = reveals[i].getBoundingClientRect().top;
let elementVisible = 150;

if(elementTop < windowHeight - elementVisible){
reveals[i].classList.add("active");
}else{
reveals[i].classList.remove("active");
}

}

}