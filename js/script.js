(function setupThemeToggle() {
    const button = document.getElementById("theme-toggle");
    const icon = document.getElementById("theme-icon");

    if (!button || !icon) {
        return;
    }

    const updateThemeIcon = (isDark) => {
        icon.src = isDark ? "assets/images/brightness.png" : "assets/images/night-mode.png";
        icon.alt = isDark ? "Disable dark mode" : "Enable dark mode";
        button.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    };

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    updateThemeIcon(document.body.classList.contains("dark-mode"));

    button.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        const isDark = document.body.classList.contains("dark-mode");
        localStorage.setItem("theme", isDark ? "dark" : "light");
        updateThemeIcon(isDark);
    });
})();

// Handle form submit on the front end only.
(function handleContactForm() {
    const form = document.querySelector(".contact-form");

    if (!form) {
        return;
    }

    const status = document.createElement("p");
    status.style.marginTop = "0.6rem";
    status.style.fontWeight = "600";
    form.appendChild(status);

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        status.textContent = "Thanks. Your message will be replied to soon.";
        form.reset();
    });
})();
