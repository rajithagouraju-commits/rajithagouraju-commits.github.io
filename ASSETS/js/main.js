
/* =====================================================
   DR. RAJITHA GOURAJU
   PORTFOLIO INTERACTIONS
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION

    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-menu a");

    if (navToggle && navMenu) {

        navToggle.addEventListener("click", function () {

            const isOpen = navMenu.classList.toggle("open");

            navToggle.setAttribute("aria-expanded", isOpen);
            navToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

        });

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navMenu.classList.remove("open");
                navToggle.setAttribute("aria-expanded", "false");
                navToggle.setAttribute("aria-label", "Open navigation");

            });

        });

        document.addEventListener("click", function (event) {

            if (
                !navMenu.contains(event.target) &&
                !navToggle.contains(event.target)
            ) {
                navMenu.classList.remove("open");
                navToggle.setAttribute("aria-expanded", "false");
                navToggle.setAttribute("aria-label", "Open navigation");
            }

        });

    }


    // ACTIVE NAVIGATION LINK

    const sections = document.querySelectorAll("main section[id]");

    function updateActiveNavigation() {

        let currentSection = "";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 150;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach(function (link) {

            link.classList.remove("active");

            if (
                link.getAttribute("href") === "#" + currentSection
            ) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveNavigation);
    updateActiveNavigation();


    // AUTOMATIC FOOTER YEAR

    const yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // PROJECT DETAILS

    const projectDetails = document.querySelectorAll(".project-details");

    projectDetails.forEach(function (detail) {

        detail.addEventListener("toggle", function () {

            if (detail.open) {

                projectDetails.forEach(function (otherDetail) {

                    if (otherDetail !== detail) {
                        otherDetail.open = false;
                    }

                });

            }

        });

    });

});
