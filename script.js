document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById("toggle-theme");
    if (!toggleBtn) return;

    const icon = toggleBtn.querySelector(".icon");
    const label = toggleBtn.querySelector(".label");

    // Always read theme fresh from localStorage
    function getTheme() {
        return localStorage.getItem("theme") || "light";
    }

    function setTheme(theme) {
        localStorage.setItem("theme", theme);
        applyTheme(theme);
    }

    function applyTheme(theme) {
        document.body.classList.remove("light", "dark");
        document.body.classList.add(theme);

        if (theme === "dark") {
            icon.textContent = "☀️";
            label.textContent = "Light";
        } else {
            icon.textContent = "🌙";
            label.textContent = "Dark";
        }
    }

    // Apply theme on page load
    applyTheme(getTheme());

    // Toggle click — ALWAYS re-read current theme
    toggleBtn.addEventListener("click", () => {
        const currentTheme = getTheme();
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        setTheme(newTheme);
    });
});



