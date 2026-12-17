
// ==================================
// 1. CONTACT FORM
// ==================================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you! Your message has been submitted.");

    contactForm.reset();

});


// ==================================
// 2. SKILL ANIMATION
// ==================================

const progressBars = document.querySelectorAll(".progress-bar");

window.addEventListener("load", function() {

    progressBars.forEach(bar => {

        const finalWidth = bar.style.width;

        bar.style.width = "0";

        setTimeout(() => {

            bar.style.transition = "width 1.5s ease";

            bar.style.width = finalWidth;

        }, 300);

    });

});


// ==================================
// 3. COUNTER ANIMATION
// ==================================

const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;

            const target = Number(counter.dataset.target);

            let current = 0;

            const increment = Math.max(1, Math.ceil(target / 40));

            const timer = setInterval(() => {

                current += increment;

                if (current >= target) {

                    current = target;

                    clearInterval(timer);

                }

                counter.textContent = current + "+";

            }, 40);

            observer.unobserve(counter);

        }

    });

}, { threshold: 0.5 });

counters.forEach(counter => observer.observe(counter));


// ==================================
// 4. NAVBAR AUTO CLOSE ON MOBILE
// ==================================

const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

const navbarMenu = document.getElementById("navbarNav");

navLinks.forEach(link => {

    link.addEventListener("click", function() {

        if (window.innerWidth < 992) {

            const menu = bootstrap.Collapse.getOrCreateInstance(navbarMenu);

            menu.hide();

        }

    });

});


// ==================================
// 5. PROJECT BUTTONS
// ==================================

document.querySelectorAll(".project-info .btn").forEach(button => {

    button.addEventListener("click", function(event) {

        if (this.getAttribute("href") === "#") {

            event.preventDefault();

            alert("Replace this button with your real project link.");

        }

    });

});
