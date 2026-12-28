
/* =========================================
   DR. RAJITHA GOURAJU — PORTFOLIO
   Main JavaScript
========================================= */


/* 01. MOBILE NAVIGATION */

const navToggle = document.querySelector(".nav-toggle");
const navLinksContainer = document.querySelector(".nav-links");
const navLinks = document.querySelectorAll(".nav-links a");

if (navToggle && navLinksContainer) {

    navToggle.addEventListener("click", () => {

        const isOpen = navLinksContainer.classList.toggle("open");

        navToggle.setAttribute("aria-expanded", isOpen);

        navToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            navLinksContainer.classList.remove("open");

            navToggle.setAttribute("aria-expanded", "false");

            navToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });

    document.addEventListener("click", (event) => {

        const clickedInsideMenu =
            navLinksContainer.contains(event.target);

        const clickedToggle =
            navToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navLinksContainer.classList.remove("open");

            navToggle.setAttribute("aria-expanded", "false");

            navToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        }

    });

}


/* 02. ACTIVE NAVIGATION HIGHLIGHTING */

const sections = document.querySelectorAll("main section");

function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 160;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {

            currentSection = section.getAttribute("id");

        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

}

window.addEventListener("scroll", updateActiveNavigation);
window.addEventListener("load", updateActiveNavigation);


/* 03. SCROLL TO TOP BUTTON */

const scrollTopButton = document.createElement("button");

scrollTopButton.className = "scroll-top";
scrollTopButton.type = "button";
scrollTopButton.textContent = "↑";

scrollTopButton.setAttribute(
    "aria-label",
    "Scroll to top"
);

document.body.appendChild(scrollTopButton);


function updateScrollButton() {

    if (window.scrollY > 400) {

        scrollTopButton.classList.add("visible");

    } else {

        scrollTopButton.classList.remove("visible");

    }

}

window.addEventListener("scroll", updateScrollButton);
window.addEventListener("load", updateScrollButton);


scrollTopButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* 04. AUTOMATIC FOOTER YEAR */

const footerText = document.querySelector("footer p");

if (footerText) {

    footerText.textContent =
        `© ${new Date().getFullYear()} Dr. Rajitha Gouraju. All rights reserved.`;

}


/* 05. PROJECT DETAILS */

// Native HTML <details> elements handle project expansion.
// Each project opens and closes independently.
// No additional JavaScript is required here.


/* 06. INITIALISE PORTFOLIO */

console.log(
    "Dr. Rajitha Gouraju portfolio loaded successfully."
);
