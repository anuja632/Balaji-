/* =====================================================
   PRELOADER
===================================================== */

window.addEventListener("load", () => {

    const preloader = document.getElementById("preloader");

    setTimeout(() => {
        preloader.classList.add("hide");
    }, 700);

});


/* =====================================================
   NAVBAR SCROLL
===================================================== */

const navbar = document.getElementById("mainNavbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});


/* =====================================================
   COUNTER ANIMATION
===================================================== */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) {
                return;
            }

            const counter = entry.target;
            const target = Number(counter.dataset.target);

            let current = 0;

            const updateCounter = () => {

                const increment = Math.ceil(target / 50);

                current += increment;

                if (current >= target) {
                    current = target;
                }

                counter.textContent = current;

                if (current < target) {
                    requestAnimationFrame(updateCounter);
                }

            };

            updateCounter();

            observer.unobserve(counter);

        });

    },
    {
        threshold: 0.5
    }
);

counters.forEach(counter => {
    counterObserver.observe(counter);
});


/* =====================================================
   LEAD FORM
===================================================== */

const leadForm = document.getElementById("leadForm");
const formMessage = document.getElementById("formMessage");

leadForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const plotSize = document.getElementById("plotSize").value;
    const budget = document.getElementById("budget").value;

    const phonePattern = /^[6-9][0-9]{9}$/;

    if (!name) {

        formMessage.textContent = "Please enter your name.";
        return;

    }

    if (!phonePattern.test(phone)) {

        formMessage.textContent =
            "Please enter a valid 10-digit mobile number.";

        return;

    }

    if (!plotSize || !budget) {

        formMessage.textContent =
            "Please select your requirements.";

        return;

    }


    const message = `
Hello, I am interested in Balaji Parcela Urbana.

Name: ${name}
Phone: ${phone}
Plot Requirement: ${plotSize}
Budget: ${budget}

I would like to know more about the project and schedule a site visit.
    `;

    const whatsappNumber = "919999999999";

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

    formMessage.textContent =
        "Thank you! Opening WhatsApp...";

});