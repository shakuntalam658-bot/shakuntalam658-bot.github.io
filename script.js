
// Mobile Navigation Menu

const menu = document.getElementById("menuToggle");
const links = document.getElementById("navLinks");

menu.addEventListener("click", function () {

    links.classList.toggle("active");

    const isOpen = links.classList.contains("active");

    menu.setAttribute("aria-expanded", isOpen);

    menu.innerHTML = isOpen ? "✕" : "☰";

});


// Close menu after clicking a navigation link

const navItems = document.querySelectorAll("#navLinks a");

navItems.forEach(function (item) {

    item.addEventListener("click", function () {

        links.classList.remove("active");

        menu.setAttribute("aria-expanded", "false");

        menu.innerHTML = "☰";

    });

});


// Automatically Update Copyright Year

document.getElementById("year").textContent =
    new Date().getFullYear();
