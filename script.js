const hiddenElements = document.querySelectorAll(".hidden");

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    {
        threshold: 0.15,
    }
);

hiddenElements.forEach((element) => {
    revealObserver.observe(element);
});

function updateActiveLink() {
    const navbar = document.querySelector("nav");
    const offset = navbar.offsetHeight + 120;

    let currentSection = sections[0].id;

    sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - offset) {
            currentSection = section.id;
        }
    });

    navLinks.forEach((link) => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + currentSection
        );
    });
}

window.addEventListener("scroll", updateActiveLink);
window.addEventListener("load", updateActiveLink);
window.addEventListener("resize", updateActiveLink);
