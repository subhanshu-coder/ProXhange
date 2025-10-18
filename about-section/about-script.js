document.addEventListener("DOMContentLoaded", function () {
    let menu = document.getElementById("hamburgerMenu");
    let navLinks = document.getElementById("navLinks");

    menu.addEventListener("click", function () {
        if (navLinks.style.display === "none" || navLinks.style.display === "") {
            navLinks.style.display = "flex";
        } else {
            navLinks.style.display = "none";
        }
    });
});
/*document.addEventListener("DOMContentLoaded", function () {
    let iphoneScreen = document.getElementById("iphoneScreen");

    iphoneScreen.addEventListener("click", function () {
        // Toggle background color outside the container
        document.body.classList.toggle("iphone-clicked");
    });
});*/