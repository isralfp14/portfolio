document.addEventListener("DOMContentLoaded", function () {
    /* ELEMENTOS PARA LOS LENGUAJES */

    // Capturar elementos
    const filterButtons = document.querySelectorAll(".filter-btn");
    const techCards = document.querySelectorAll(".tech-card");

    // Averiguar cual es el filtro activo
    for (let i = 0; i < filterButtons.length; i++) {
        filterButtons[i].addEventListener('click', function () {
            for (let j = 0; j < filterButtons.length; j++) {
                filterButtons[j].classList.remove("active");

            }
            this.classList.add("active");
            const selectedFilter = this.getAttribute("data-filter");

            // Colorear logos segun filtro
            for (let k = 0; k < techCards.length; k++) {
                const cardCategory = techCards[k].getAttribute("data-category");
                if (selectedFilter === "all" || selectedFilter === cardCategory) {
                    techCards[k].classList.add("is-active");
                }
                else {
                    techCards[k].classList.remove("is-active");
                }



            }

        });

    }

    /* ABRIR MENÚ DESPLEGABLE */
    const menuToggle = document.querySelector(".menu-toggle");
    const menuIcon = menuToggle.querySelector("i");
    const nav = document.querySelector("nav");
    const navLinks = document.querySelectorAll("nav a");

    menuToggle.addEventListener("click", function () {
        nav.classList.toggle("is-open");

        if (nav.classList.contains("is-open")) {
            menuIcon.classList.remove("fa-bars");
            menuIcon.classList.add("fa-times");
        } else {
            menuIcon.classList.remove("fa-times");
            menuIcon.classList.add("fa-bars");
        }
    });

    for (let i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener("click", function () {
            nav.classList.remove("is-open");
            menuIcon.classList.remove("fa-times");
            menuIcon.classList.add("fa-bars");
        });

    }
});