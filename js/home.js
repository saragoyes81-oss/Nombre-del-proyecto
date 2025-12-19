document.addEventListener("DOMContentLoaded", () => {

    const messageContainer = document.getElementById("welcome-message");

    if (messageContainer) {
        const hour = new Date().getHours();
        let greeting;

        if (hour < 12) {
            greeting = "Buenos días. Descubre la esencia de Sri Lanka a través de sus especias.";
        } else if (hour < 18) {
            greeting = "Buenas tardes. Explora los sabores de Sri Lanka.";
        } else {
            greeting = "Buenas noches. Sumérgete en la tradición gastronómica de Sri Lanka.";
        }

        messageContainer.textContent = greeting;
    }

});

const dropdown = document.getElementById("dropdown-menu");

if (dropdown) {
    const content = dropdown.querySelector(".dropdown-content");

    dropdown.addEventListener("mouseover", () => {
        content.style.display = "block";
    });

    dropdown.addEventListener("mouseout", () => {
        content.style.display = "none";
    });
}
