const menuBtn=document.querySelector(".menu-btn");
const navLinks=document.querySelector(".nav-links");
const navItems=document.querySelectorAll(".nav-links a");
const sections=document.querySelectorAll("section");
const header=document.querySelector("header");
const topBtn=document.getElementById("topBtn");

menuBtn.addEventListener("click",()=>{

navLinks.classList.toggle("active");

if(navLinks.classList.contains("active")){

menuBtn.innerHTML='<i class="fa-solid fa-xmark"></i>';

}

else{

menuBtn.innerHTML='<i class="fa-solid fa-bars"></i>';

}

});

navItems.forEach(link=>{

link.addEventListener("click",()=>{

navLinks.classList.remove("active");

menuBtn.innerHTML='<i class="fa-solid fa-bars"></i>';

});

});

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-150;

const sectionHeight=section.offsetHeight;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navItems.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

if(window.scrollY>60){

header.style.boxShadow="0 10px 30px rgba(0,0,0,.12)";

}

else{

header.style.boxShadow="0 5px 20px rgba(0,0,0,.05)";

}

if(window.scrollY>500){

topBtn.classList.add("show");

}

else{

topBtn.classList.remove("show");

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},

{

threshold:.2

});

document.querySelectorAll("section").forEach(section=>{

section.classList.add("fade-up");

observer.observe(section);

});

const form=document.querySelector("form");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

const inputs=form.querySelectorAll("input,textarea");

let valid=true;

inputs.forEach(input=>{

if(input.value.trim()===""){

valid=false;

input.style.borderColor="red";

}

else{

input.style.borderColor="#e2e8f0";

}

});

if(valid){

alert("Thank you! Your message has been submitted successfully.");

form.reset();

}

});

}