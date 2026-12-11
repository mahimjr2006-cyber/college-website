// Welcome Message

window.addEventListener("load", () => {

console.log("ABC College Website Loaded");

});

// Mobile Menu

const menuBtn =
document.querySelector(".menu-btn");

const navLinks =
document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

navLinks.classList.toggle("active");

});

// Apply Button

document.getElementById("applyBtn")
.addEventListener("click", () => {

alert(
"Admissions are now open. Application portal coming soon."
);

});

// Contact Form Validation

const form =
document.getElementById("contactForm");

const successMessage =
document.getElementById("successMessage");

form.addEventListener("submit",(e)=>{

e.preventDefault();

let name =
document.getElementById("name").value.trim();

let email =
document.getElementById("email").value.trim();

let message =
document.getElementById("message").value.trim();

if(name==="" || email==="" || message==="")
{
successMessage.style.color="red";
successMessage.innerText=
"Please fill all fields.";
return;
}

const emailPattern =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email))
{
successMessage.style.color="red";
successMessage.innerText=
"Please enter a valid email.";
return;
}

successMessage.style.color="green";
successMessage.innerText=
"Message submitted successfully!";

form.reset();

});