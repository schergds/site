const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const THEME_KEY = "theme";
const themeToggle = document.getElementById("theme-toggle");
const root = document.documentElement;

function setTheme(theme) {
  root.setAttribute("data-theme", theme);
  if (themeToggle) {
    themeToggle.textContent = theme === "dark" ? "Tema: Escuro" : "Tema: Claro";
    themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
  }
}

if (themeToggle) {
  const currentTheme = root.getAttribute("data-theme") || "light";
  setTheme(currentTheme);

  themeToggle.addEventListener("click", () => {
    const activeTheme = root.getAttribute("data-theme") || "light";
    const nextTheme = activeTheme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem(THEME_KEY, nextTheme);
  });
}

const revealElements = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => observer.observe(el));
