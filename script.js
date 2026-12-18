
/* =========================================
   NEXORA - JAVASCRIPT
========================================= */


/* 1. MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");
    menuToggle.classList.toggle("active");

    const isExpanded = menuToggle.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isExpanded);

});


/* CLOSE MENU AFTER CLICKING A NAV LINK */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* 2. PRICING TOGGLE */

const billingButtons = document.querySelectorAll(".billing-btn");

const prices = document.querySelectorAll(".price strong");

billingButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedPlan = button.dataset.plan;

        // Update active button

        billingButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Update prices

        prices.forEach(price => {

            if (selectedPlan === "monthly") {

                price.textContent = price.dataset.monthly;

            } else {

                price.textContent = price.dataset.yearly;

            }

        });

    });

});


/* 3. FAQ ACCORDION */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    question.setAttribute("aria-expanded", "false");

    question.addEventListener("click", () => {

        const isOpen = item.classList.contains("active");

        // Close all FAQ items

        faqItems.forEach(faq => {

            faq.classList.remove("active");

            faq.querySelector(".faq-answer").style.maxHeight = null;

            faq.querySelector(".faq-question")
                .setAttribute("aria-expanded", "false");

        });

        // Open selected FAQ

        if (!isOpen) {

            item.classList.add("active");

            answer.style.maxHeight = answer.scrollHeight + "px";

            question.setAttribute("aria-expanded", "true");

        }

    });

});


/* 4. BACK TO TOP BUTTON */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});


/* 5. CLOSE MOBILE MENU WHEN RESIZING */

window.addEventListener("resize", () => {

    if (window.innerWidth > 768) {

        navLinks.classList.remove("active");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});


/* 6. FOOTER YEAR */

const footerYear = document.querySelector(".footer-bottom p");

if (footerYear) {

    footerYear.textContent =
        `© ${new Date().getFullYear()} NEXORA. All rights reserved.`;

}


/* 7. CONSOLE MESSAGE */

console.log(
    "%c Welcome to NEXORA! ",
    "background: #8059e8; color: white; padding: 10px; font-size: 16px;"
);

console.log("Website Layout Clone - μLearn LF 2026");
