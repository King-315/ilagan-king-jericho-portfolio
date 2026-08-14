/* =========================================
   PROJECTS JAVASCRIPT
========================================= */


/*
    Project cards can be expanded later
    with filtering, modals, galleries,
    or dynamic project loading.

    For now, this file is intentionally
    kept lightweight.
*/


const projectCards = document.querySelectorAll(".project-card");


projectCards.forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.classList.add("project-hover");

    });


    card.addEventListener("mouseleave", () => {

        card.classList.remove("project-hover");

    });

});