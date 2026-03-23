const video = document.getElementById("myVideo");

window.addEventListener("load", () => {
    video.play().catch(() => {
        console.log("Autoplay blocked");
    });
});


const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});