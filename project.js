// Sticky Navbar
window.addEventListener("scroll", function () {
    document.getElementById("header")
        .classList.toggle("scrolled", window.scrollY > 50);
});

// Mobile Menu
document.getElementById("menuToggle")
    .addEventListener("click", function () {
        document.getElementById("navLinks").classList.toggle("active");
    });

// Scroll Reveal
window.addEventListener("scroll", () => {
    document.querySelectorAll(".reveal").forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) {
            el.classList.add("active");
        }
    });
});

// Filter Projects
const filterBtns = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".project-card");

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector(".filter-btn.active").classList.remove("active");
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");

        cards.forEach(card => {
            if (filter === "all" || card.getAttribute("data-category") === filter) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});

// Animate Progress Bars
window.addEventListener("load", () => {
    document.querySelectorAll(".progress").forEach(bar => {
        bar.style.width = bar.getAttribute("data-progress") + "%";
    });
});

// Modal
const modal = document.getElementById("projectModal");
const detailsBtns = document.querySelectorAll(".details-btn");
const closeBtn = document.querySelector(".close-btn");

detailsBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        modal.style.display = "flex";
    });
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.onclick = function(e){
    if(e.target === modal){
        modal.style.display = "none";
    }
};