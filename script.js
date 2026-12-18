
// ===== PORTFOLIO INITIALIZATION =====

document.addEventListener("DOMContentLoaded", () => {

    console.log("Welcome to Gajina's Portfolio!");

    // Navigation click effect
    const navigationLinks = document.querySelectorAll(".navbar a");

    navigationLinks.forEach((link) => {
        link.addEventListener("click", () => {
            console.log("Navigated to:", link.textContent);
        });
    });

    // Reveal sections when scrolling
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, {
        threshold: 0.12
    });

    sections.forEach((section) => {
        observer.observe(section);
    });

});
