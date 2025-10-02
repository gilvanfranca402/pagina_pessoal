// Animação das barras de habilidades
window.addEventListener("load", () => {
  document.querySelectorAll(".bar span").forEach(span => {
    span.style.width = span.getAttribute("data-width");
  });
});

// Menu responsivo
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("nav ul");
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Alternância de tema claro/escuro
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});
