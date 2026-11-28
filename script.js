
/* =====================================
   HAMZA MEJRI - PERSONAL PORTFOLIO
   JavaScript Functionality
===================================== */


// =====================================
// 1. DARK / LIGHT MODE
// =====================================

const themeToggle = document.getElementById("themeToggle");

const themeIcon = themeToggle.querySelector("i");

// Restore saved theme or use light mode
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
}

function updateThemeIcon() {

    const isDark = document.body.classList.contains("dark-theme");

    themeIcon.className = isDark
        ? "fas fa-sun"
        : "fas fa-moon";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );

}

updateThemeIcon();


// Toggle theme when clicked
themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-theme");

    const isDark = document.body.classList.contains("dark-theme");

    localStorage.setItem(
        "portfolio-theme",
        isDark ? "dark" : "light"
    );

    updateThemeIcon();

});


// =====================================
// 2. MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

const menuIcon = menuToggle.querySelector("i");


// Open / close menu
menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("show");

    menuIcon.className = isOpen
        ? "fas fa-times"
        : "fas fa-bars";

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


// Close menu after clicking a navigation link
document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        menuIcon.className = "fas fa-bars";

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

});


// Close menu when clicking outside
document.addEventListener("click", event => {

    const clickedInsideMenu = navLinks.contains(event.target);

    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {

        navLinks.classList.remove("show");

        menuIcon.className = "fas fa-bars";

        menuToggle.setAttribute("aria-expanded", "false");

    }

});


// =====================================
// 3. SMOOTH SCROLLING
// =====================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

        const targetId = link.getAttribute("href");

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


// =====================================
// 4. DYNAMIC COPYRIGHT YEAR
// =====================================

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();


// =====================================
// 5. SCROLL REVEAL ANIMATIONS
// =====================================

const revealElements = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


if (prefersReducedMotion) {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

} else {

    const observer = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );


    revealElements.forEach(element => {
        observer.observe(element);
    });

}


// =====================================
// 6. ACTIVE NAVIGATION ON SCROLL
// =====================================

const sections = document.querySelectorAll("main section[id]");

const navItems = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const currentId = entry.target.id;

                navItems.forEach(link => {

                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === `#${currentId}`
                    );

                });

            }

        });

    },
    {
        threshold: 0.3
    }
);


sections.forEach(section => {
    sectionObserver.observe(section);
});


// =====================================
// 7. CLOSE MOBILE MENU ON RESIZE
// =====================================

window.addEventListener("resize", () => {

    if (window.innerWidth > 700) {

        navLinks.classList.remove("show");

        menuIcon.className = "fas fa-bars";

        menuToggle.setAttribute("aria-expanded", "false");

    }

});


// =====================================
// PORTFOLIO JAVASCRIPT COMPLETED
// =====================================
