
// Mobile Menu

let menu = document.getElementById("menuToggle");

let links = document.getElementById("navLinks");

menu.onclick = function() {

    links.classList.toggle("active");

};

// Close menu after clicking a link

let items = document.querySelectorAll("#navLinks a");

items.forEach(function(item) {

    item.onclick = function() {

        links.classList.remove("active");

    };

});

// Current Year

document.getElementById("year").innerHTML =
    new Date().getFullYear();
