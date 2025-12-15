/* ---------- Global Theme Data ---------- */
const themes = [
    {
        name: "Aurora",
        bgMain: "#0f172a",
        bgCard: "#111827",
        accentPrimary: "#38bdf8",
        accentSecondary: "#a78bfa",
        textMain: "#e5e7eb",
        textMuted: "#9ca3af",
        borderColor: "#1f2933"
    },
    {
        name: "Solarpunk",
        bgMain: "#022c22",
        bgCard: "#064e3b",
        accentPrimary: "#a3e635",
        accentSecondary: "#22c55e",
        textMain: "#ecfdf5",
        textMuted: "#bbf7d0",
        borderColor: "#065f46"
    },
    {
        name: "Midnight-Rose",
        bgMain: "#1f0a14",
        bgCard: "#2a0e1a",
        accentPrimary: "#fb7185",
        accentSecondary: "#f43f5e",
        textMain: "#fdf2f8",
        textMuted: "#fbcfe8",
        borderColor: "#3f0f1f"
    },
    {
    name: "Cloud",
    bgMain: "#f8fafc",
    bgCard: "#ffffff",
    accentPrimary: "#0ea5e9",
    accentSecondary: "#6366f1",
    textMain: "#0f172a",
    textMuted: "#475569",
    borderColor: "#e2e8f0"
}

];

/* ---------- Apply Theme Function (GLOBAL) ---------- */
function applyTheme(theme) {
    const root = document.documentElement;

    root.style.setProperty("--bg-main", theme.bgMain);
    root.style.setProperty("--bg-card", theme.bgCard);
    root.style.setProperty("--accent-primary", theme.accentPrimary);
    root.style.setProperty("--accent-secondary", theme.accentSecondary);
    root.style.setProperty("--text-main", theme.textMain);
    root.style.setProperty("--text-muted", theme.textMuted);
    root.style.setProperty("--border-color", theme.borderColor);

    localStorage.setItem("theme", theme.name);
}

/* ---------- Load Saved Theme IMMEDIATELY ----------  */
const savedThemeName = localStorage.getItem("theme");
const savedTheme = themes.find(t => t.name === savedThemeName) || themes[0];
applyTheme(savedTheme);

/* ---------- Page-Specific Features ---------- */
document.addEventListener("DOMContentLoaded", () => {

    // ---------- Active Nav Link ----------
    const navLinks = document.querySelectorAll("nav a");
    const currentPage = window.location.pathname.split("/").pop();

    navLinks.forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.style.color = "var(--accent-primary)";
            link.style.fontWeight = "600";
        }
    });

    // ---------- Theme Toggle Button ----------
    let currentThemeIndex = themes.indexOf(savedTheme);

    const themeButton = document.createElement("button");
    themeButton.innerText = "🎨 " + savedTheme.name;
    themeButton.className = "theme-toggle";

    const themeLi = document.createElement("li");
    themeLi.appendChild(themeButton);

    document.querySelector("nav ul").appendChild(themeLi);

    themeButton.addEventListener("click", () => {
        currentThemeIndex = (currentThemeIndex + 1) % themes.length;
        applyTheme(themes[currentThemeIndex]);
        themeButton.innerText = "🎨 " + themes[currentThemeIndex].name;
    });

    // ---------- Scroll to Top Button ----------
    const scrollBtn = document.createElement("button");
    scrollBtn.innerText = "↑";
    scrollBtn.className = "scroll-top";
    document.body.appendChild(scrollBtn);

    scrollBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    window.addEventListener("scroll", () => {
        scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
    });
});

/* ---------- Toast Message (Single Instance) ---------- */
const messages = [
    "Thanks for visiting my site! 🚀",
    "The console never lies. 👀",
    "Something amazing is about to happen. Maybe. 🤷‍♂️",
    "Trent Wiesner was here...",
    "You clicked the button! 🎉"
];

function showMessage() {
    const msg = messages[Math.floor(Math.random() * messages.length)];
    showToast(msg);
}

/* ---------- Button Click Counter (Home Page) ---------- */
function updateClickCount() {
    const countElement = document.getElementById("click-count");
    if (!countElement) return; // Only run on index.html

    let count = localStorage.getItem("buttonClicks");
    count = count ? parseInt(count) : 0;

    countElement.innerText = `Clicked ${count} time${count === 1 ? "" : "s"}`;
}

// Increase count when button is clicked
const originalShowMessage = showMessage;
showMessage = function () {
    let count = localStorage.getItem("buttonClicks");
    count = count ? parseInt(count) : 0;
    count++;

    localStorage.setItem("buttonClicks", count);

    updateClickCount();
    originalShowMessage();
};

// Update count on page load
document.addEventListener("DOMContentLoaded", updateClickCount);


function showToast(text) {
    const existingToast = document.querySelector(".toast");
    if (existingToast) existingToast.remove();

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerText = text;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add("show"), 50);

    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
