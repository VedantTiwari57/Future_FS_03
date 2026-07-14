document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       MOBILE MENU TOGGLE
    ========================= */

    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.querySelector(".nav-links");

    if (menuBtn) {
        menuBtn.addEventListener("click", function () {
            navLinks.classList.toggle("active");
        });
    }

    /* =========================
       CONTACT FORM (ALL FORMS)
    ========================= */

    const forms = document.querySelectorAll("form");

    forms.forEach((form) => {

        form.addEventListener("submit", function (e) {
            e.preventDefault();

            // Get form inputs
            const inputs = form.querySelectorAll("input, textarea");

            let isValid = true;

            inputs.forEach(input => {
                if (input.hasAttribute("required") && input.value.trim() === "") {
                    isValid = false;
                }
            });

            if (!isValid) {
                alert("Please fill all required fields.");
                return;
            }

            // Success message
            alert("Thank you! Your request has been submitted successfully.");

            form.reset();
        });

    });

    /* =========================
       SMOOTH SCROLL (optional improvement)
    ========================= */

    const links = document.querySelectorAll("a[href^='#']");

    links.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            const targetId = this.getAttribute("href");
            const target = document.querySelector(targetId);

            if (target) {
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

});