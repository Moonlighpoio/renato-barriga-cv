// Tema oscuro (por defecto) / claro
const themeToggle = document.getElementById("theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
  themeToggle.setAttribute(
    "aria-label",
    theme === "dark" ? "Activar tema claro" : "Activar tema oscuro"
  );
  themeColor.setAttribute("content", theme === "dark" ? "#060a14" : "#f4f7fd");
}

applyTheme(localStorage.getItem("theme") === "light" ? "light" : "dark");

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  applyTheme(next);
  localStorage.setItem("theme", next);
});

// Menú móvil
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll("#nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Sección activa en el menú (scroll spy)
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("#nav-menu a");

window.addEventListener("scroll", () => {
  const pos = window.scrollY + 120;
  let current = "";
  sections.forEach((section) => {
    if (pos >= section.offsetTop) current = section.id;
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
});

// Efecto de escritura en el hero
const roles = ["Ingeniero en Informática", "Desarrollador de Software", "Estudiante Duoc UC"];
const typingEl = document.getElementById("typing");
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const currentRole = roles[roleIndex];
  if (!deleting) {
    typingEl.textContent = currentRole.slice(0, ++charIndex);
    if (charIndex === currentRole.length) {
      deleting = true;
      setTimeout(typeLoop, 1600);
      return;
    }
    setTimeout(typeLoop, 80);
  } else {
    typingEl.textContent = currentRole.slice(0, --charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
    setTimeout(typeLoop, 40);
  }
}
typeLoop();

// Animación de reveal y barras de habilidades al hacer scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        entry.target.querySelectorAll(".skill-fill").forEach((fill) => {
          fill.style.width = fill.dataset.width + "%";
        });
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".section").forEach((section) => {
  section.classList.add("reveal");
  observer.observe(section);
});

// Descargar CV como PDF (abre el diálogo de impresión para guardar como PDF)
document.getElementById("btn-descargar").addEventListener("click", () => {
  window.print();
});

// Formulario (demostración)
const form = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  formMessage.hidden = false;
  formMessage.textContent =
    "¡Gracias por tu mensaje! Este es un formulario de demostración: conecta tu servicio de email o formulario favorito.";
  form.reset();
});

// Año del footer
document.getElementById("year").textContent = new Date().getFullYear();