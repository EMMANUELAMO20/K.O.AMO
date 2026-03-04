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

// Animate Progress
window.addEventListener("load", () => {
    document.getElementById("progressBar").style.width = "75%";
});

// Scroll Reveal
window.addEventListener("scroll", () => {
    document.querySelectorAll(".reveal").forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) {
            el.classList.add("active");
        }
    });
});

// Donation Amount Selection
const amountBtns = document.querySelectorAll(".amount-btn");
const impactText = document.getElementById("impactText");

amountBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector(".amount-btn.active")?.classList.remove("active");
        btn.classList.add("active");

        const amount = btn.innerText.replace("$", "");

        if (amount >= 100) {
            impactText.innerText = "Your donation can sponsor education and medical care.";
        } else if (amount >= 50) {
            impactText.innerText = "Your donation provides food packages for families.";
        } else {
            impactText.innerText = "Your support helps provide essential supplies.";
        }
    });
});

// Counter Animation
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
    const updateCount = () => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;
        const increment = target / 100;

        if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(updateCount, 20);
        } else {
            counter.innerText = target;
        }
    };
    updateCount();
});