document.addEventListener("DOMContentLoaded", () => {

    // ==========================
    // Current Year
    // ==========================

    const footer = document.querySelector("footer .container");

    if (footer) {
        footer.innerHTML =
            `© ${new Date().getFullYear()} Sahel Ahmed • Built with HTML, CSS & JavaScript`;
    }

    // ==========================
    // Smooth Scroll
    // ==========================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });

    // ==========================
    // Navbar Shadow
    // ==========================

    const header = document.querySelector(".header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    });

    // ==========================
    // Reveal Animation
    // ==========================

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {
        threshold: 0.15
    });

    document.querySelectorAll(".card,.app-card,.skill,.contact-box")
        .forEach(el => {

            el.classList.add("hidden");

            observer.observe(el);

        });

    // ==========================
    // Active Navbar
    // ==========================

    const sections = document.querySelectorAll("section");

    const navLinks = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const top = section.offsetTop - 120;

            const height = section.clientHeight;

            if (scrollY >= top) {

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    });

    // ==========================
    // Typing Effect
    // ==========================

    const titles = [

        "Flutter Developer",

        "Android Developer",

        "Mobile App Developer",

        "UI Enthusiast"

    ];

    const heading = document.querySelector(".hero h2");

    if (heading) {

        let word = 0;

        let char = 0;

        let deleting = false;

        function type() {

            const text = titles[word];

            heading.textContent = text.substring(0, char);

            if (!deleting) {

                char++;

                if (char > text.length) {

                    deleting = true;

                    setTimeout(type, 1200);

                    return;

                }

            } else {

                char--;

                if (char < 0) {

                    deleting = false;

                    word++;

                    if (word >= titles.length)
                        word = 0;

                }

            }

            setTimeout(type, deleting ? 50 : 100);

        }

        type();

    }

});