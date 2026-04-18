const portfolioProjects = [
    {
        title: "Portfolio Page Refresh",
        category: "web",
        level: "beginner",
        year: 2026,
        description: "A responsive personal site focused on semantic structure, theme persistence, and interactive sections."
    },
    {
        title: "2D Browser Game",
        category: "game",
        level: "intermediate",
        year: 2025,
        description: "A p5.js platformer experiment with movement, obstacles, and a lightweight gameplay loop."
    },
    {
        title: "Mobile UI Prototype",
        category: "design",
        level: "beginner",
        year: 2024,
        description: "A mobile-first prototype exploring layout flow, screen transitions, and practical interface planning."
    },
    {
        title: "JavaScript Interaction Lab",
        category: "web",
        level: "advanced",
        year: 2026,
        description: "A collection of DOM, state, and validation exercises used to practice multi-step front-end logic."
    },
    {
        title: "Gameplay Mechanics Sandbox",
        category: "game",
        level: "advanced",
        year: 2023,
        description: "A small testbed for trying character movement ideas and balancing interaction rules."
    }
];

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

(function setupVisitorState() {
    const form = document.getElementById("visitor-form");
    const nameInput = document.getElementById("visitor-name");
    const levelSelect = document.getElementById("experience-level");
    const clearButton = document.getElementById("clear-visitor-state");
    const greeting = document.getElementById("visitor-greeting");
    const status = document.getElementById("visitor-status");
    const trackLabel = document.getElementById("selected-track-label");
    const trackMessage = document.getElementById("track-message");
    const filterSelect = document.getElementById("project-filter");
    const sortSelect = document.getElementById("project-sort");
    const projectList = document.getElementById("project-list");
    const projectCount = document.getElementById("project-count");
    const timer = document.getElementById("visit-timer");

    if (!form || !nameInput || !levelSelect || !projectList || !projectCount || !timer) {
        return;
    }

    const state = {
        visitorName: localStorage.getItem("visitorName") || "",
        experienceLevel: localStorage.getItem("experienceLevel") || "beginner",
        filter: "all",
        sort: "newest"
    };

    const levelDescriptions = {
        beginner: "Beginner mode highlights the most approachable projects first.",
        intermediate: "Intermediate mode balances guidance with more technical projects.",
        advanced: "Advanced mode puts the more challenging logic-heavy projects in focus."
    };

    const formatLevel = (value) => value.charAt(0).toUpperCase() + value.slice(1);

    const renderProjects = () => {
        let visibleProjects = portfolioProjects.filter((project) => {
            const matchesCategory = state.filter === "all" || project.category === state.filter;
            const matchesLevel = project.level === state.experienceLevel;

            if (state.experienceLevel === "intermediate") {
                return matchesCategory && (project.level === "intermediate" || project.level === "beginner");
            }

            if (state.experienceLevel === "advanced") {
                return matchesCategory;
            }

            return matchesCategory && matchesLevel;
        });

        visibleProjects = visibleProjects.sort((left, right) => {
            if (state.sort === "title") {
                return left.title.localeCompare(right.title);
            }

            if (state.sort === "oldest") {
                return left.year - right.year;
            }

            return right.year - left.year;
        });

        projectList.innerHTML = visibleProjects.map((project) => `
            <article class="project-card">
                <div class="project-badges">
                    <span>${project.category}</span>
                    <span>${project.level}</span>
                    <span>${project.year}</span>
                </div>
                <h3>${project.title}</h3>
                <p class="project-meta">${project.description}</p>
            </article>
        `).join("");

        projectCount.textContent = String(visibleProjects.length);
        trackLabel.textContent = formatLevel(state.experienceLevel);

        if (trackMessage) {
            trackMessage.textContent = levelDescriptions[state.experienceLevel];
        }
    };

    const syncGreeting = () => {
        if (state.visitorName) {
            greeting.textContent = `${state.visitorName}, your portfolio view is saved and tuned for ${formatLevel(state.experienceLevel)} projects.`;
            return;
        }

        greeting.textContent = "Save your name and preferred project level to keep the page tailored to you.";
    };

    const syncInputs = () => {
        nameInput.value = state.visitorName;
        levelSelect.value = state.experienceLevel;
        filterSelect.value = state.filter;
        sortSelect.value = state.sort;
    };

    const saveState = () => {
        localStorage.setItem("visitorName", state.visitorName);
        localStorage.setItem("experienceLevel", state.experienceLevel);
    };

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        state.visitorName = nameInput.value.trim();
        state.experienceLevel = levelSelect.value;
        saveState();
        syncGreeting();
        renderProjects();
        status.textContent = "Preferences saved.";
    });

    clearButton.addEventListener("click", () => {
        state.visitorName = "";
        state.experienceLevel = "beginner";
        state.filter = "all";
        state.sort = "newest";
        localStorage.removeItem("visitorName");
        localStorage.removeItem("experienceLevel");
        syncInputs();
        syncGreeting();
        renderProjects();
        status.textContent = "Saved preferences cleared.";
    });

    levelSelect.addEventListener("change", () => {
        state.experienceLevel = levelSelect.value;
        renderProjects();
    });

    filterSelect.addEventListener("change", () => {
        state.filter = filterSelect.value;
        renderProjects();
    });

    sortSelect.addEventListener("change", () => {
        state.sort = sortSelect.value;
        renderProjects();
    });

    let secondsOnSite = 0;
    const updateTimer = () => {
        const minutes = Math.floor(secondsOnSite / 60);
        const seconds = secondsOnSite % 60;
        timer.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
        secondsOnSite += 1;
    };

    syncInputs();
    syncGreeting();
    renderProjects();
    updateTimer();
    window.setInterval(updateTimer, 1000);
})();

// Keep the original front-end-only contact confirmation until the validation upgrade is added.
(function handleContactForm() {
    const form = document.querySelector(".contact-form");

    if (!form) {
        return;
    }

    const status = document.createElement("p");
    status.className = "inline-status";
    status.setAttribute("aria-live", "polite");
    form.appendChild(status);

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        status.textContent = "Thanks. Your message is recorded on the front end for now.";
        form.reset();
    });
})();
