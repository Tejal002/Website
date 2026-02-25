document.addEventListener("DOMContentLoaded", function () {

    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");
    const toggle = document.getElementById("themeToggle");

    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });

    toggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        toggle.textContent =
            document.body.classList.contains("dark") ? "☀️" : "🌙";
    });

});
function changeBottle(imagePath) {
    const bottle = document.getElementById("mainBottle");
    bottle.src = imagePath;
}

