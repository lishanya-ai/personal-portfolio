// 1. PAGE SCROLL ANIMATION

const sections = document.querySelectorAll(".section");

sections.forEach(function(section) {
    section.style.opacity = "0";
    section.style.transform = "translateY(40px)";
    section.style.transition = "all 0.8s ease";
});

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }

    });

}, {
    threshold: 0.15
});

sections.forEach(function(section) {
    observer.observe(section);
});


// 2. NAVBAR ACTIVE LINK

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {
            item.style.color = "#ddd1ef";
        });

        link.style.color = "#c084fc";

    });

});


// 3. BACK TO TOP BUTTON

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.id = "topButton";

topButton.style.position = "fixed";
topButton.style.bottom = "25px";
topButton.style.right = "25px";
topButton.style.width = "45px";
topButton.style.height = "45px";
topButton.style.border = "none";
topButton.style.borderRadius = "50%";
topButton.style.background = "#9333ea";
topButton.style.color = "white";
topButton.style.fontSize = "25px";
topButton.style.cursor = "pointer";
topButton.style.display = "none";
topButton.style.zIndex = "999";

document.body.appendChild(topButton);


// Show button when scrolling

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }

});


// Scroll to top when clicked

topButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// 4. AUTOMATIC FOOTER YEAR

const footer = document.querySelector("footer p");

if (footer) {
    footer.innerHTML =
        "© " + new Date().getFullYear() +
        " Lishanya S. All Rights Reserved.";
}


// 5. WELCOME MESSAGE IN CONSOLE

console.log("Welcome to Lishanya's Portfolio!");