console.log("Let's make a portfolio");

let hamburger = document.querySelector(".hamburger");
hamburger.addEventListener("click", ()=>{
    console.log("clicked")
    document.querySelector(".tri").classList.toggle("tri-clicked");
})

let navLinks = document.querySelectorAll(".tri p, nav a")
navLinks.forEach(link => {
    link.addEventListener("click", ()=>{
const targetId = link.getAttribute("data-target")
const targetSec = document.getElementById(targetId);
if(targetSec){
    targetSec.scrollIntoView({
        behavior: "smooth"
    })
}
    })
})

// let close = document.querySelector(".close");
// let menu = document.querySelector(".tri");
// close.addEventListener("click", ()=>{
//     console.log("menu closed")
//     document.querySelector(".menu").classList.remove("tri-clicked")
//     menu.classList.toggle("hidden");
// })  
   
let close = document.querySelector(".close");
let menu = document.querySelector(".tri");  
hamburger.addEventListener("click", ()=>{
        console.log("menu toggled")
     menu.classList.add("tri-clicked");
    }) 
    close.addEventListener("click", ()=>{
        console.log("menu closed")
        menu.classList.remove("tri-clicked");
    })