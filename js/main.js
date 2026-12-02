
document.addEventListener("DOMContentLoaded", () => {
    // Automatically update the copyright year
    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }
});
