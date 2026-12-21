
// 1. Show a message when the website loads
console.log("THE GENTLEMEN website loaded successfully!");

// 2. Smooth scrolling when clicking navigation links
document.querySelectorAll('a[href^="#"]').forEach(function(link) {
    link.addEventListener("click", function(event) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// 3. Change navbar appearance when scrolling
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function() {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// 4. Display a welcome message
window.addEventListener("load", function() {
    console.log("Welcome to THE GENTLEMEN.");
});
