// Sticky Navbar
window.addEventListener("scroll", () => {
    document.getElementById("header")
    .classList.toggle("scrolled", window.scrollY > 50);
});

// Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Counter Animation
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
    const updateCount = () => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;
        const increment = target / 200;

        if(count < target){
            counter.innerText = Math.ceil(count + increment);
            setTimeout(updateCount,10);
        } else {
            counter.innerText = target;
        }
    };
    updateCount();
});

// Progress Bar Animation
const progresses = document.querySelectorAll(".progress");

window.addEventListener("scroll", () => {
    progresses.forEach(progress => {
        const position = progress.getBoundingClientRect().top;
        if(position < window.innerHeight - 100){
            progress.style.width = progress.getAttribute("data-width");
        }
    });
});

// Scroll Reveal
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
    reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const revealTop = reveal.getBoundingClientRect().top;

        if(revealTop < windowHeight - 100){
            reveal.classList.add("active");
        }
    });
});