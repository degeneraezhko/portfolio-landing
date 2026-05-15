// Theme toggle
const themeToggle = document.getElementById("themeToggle");
const html = document.documentElement;

themeToggle.addEventListener("click", () => {
  const current = html.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  themeToggle.textContent = next === "dark" ? "🌙" : "☀️";
  localStorage.setItem("theme", next);
});

const saved = localStorage.getItem("theme");
if (saved) {
  html.setAttribute("data-theme", saved);
  themeToggle.textContent = saved === "dark" ? "🌙" : "☀️";
}

// Mobile menu
const burger = document.getElementById("burger");
const nav = document.querySelector(".header__nav");

burger.addEventListener("click", () => {
  const open = nav.style.display === "flex";
  nav.style.display = open ? "none" : "flex";
  nav.style.flexDirection = "column";
  nav.style.position = "absolute";
  nav.style.top = "60px";
  nav.style.right = "20px";
  nav.style.background = "var(--surface)";
  nav.style.padding = open ? "" : "16px";
  nav.style.borderRadius = "8px";
  nav.style.border = open ? "" : "1px solid var(--border)";
});

// Scroll animations
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll(".skill-card, .project-card, .stat").forEach((el) => {
  el.classList.add("animate-in");
  observer.observe(el);
});

// Contact form
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target;
  const data = Object.fromEntries(new FormData(form));
  console.log("Form submitted:", data);
  alert("Сообщение отправлено! (демо)");
  form.reset();
});
