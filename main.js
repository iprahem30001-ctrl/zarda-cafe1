
"use strict";

// Accessible mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    }
  });
}

// Menu category filtering
const filterButtons = [...document.querySelectorAll(".filter-btn")];
const menuItems = [...document.querySelectorAll(".menu-item")];
const emptyState = document.querySelector(".empty-state");
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    const category = button.dataset.filter;
    let visible = 0;
    menuItems.forEach(item => {
      const show = category === "all" || item.dataset.category === category;
      item.hidden = !show;
      if (show) visible++;
    });
    if (emptyState) emptyState.style.display = visible ? "none" : "block";
  });
});

// Contact form: client-side validation only (no server submission)
const contactForm = document.querySelector("#contactForm");
if (contactForm) {
  const fields = [
    { input: document.querySelector("#name"), error: "nameError", message: "Please enter your name." },
    { input: document.querySelector("#email"), error: "emailError", message: "Please enter a valid email address." },
    { input: document.querySelector("#message"), error: "messageError", message: "Please write your message." }
  ];
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    let valid = true;
    fields.forEach(field => {
      const value = field.input.value.trim();
      const fieldValid = field.input.type === "email"
        ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        : value.length > 0;
      const error = document.getElementById(field.error);
      error.textContent = fieldValid ? "" : field.message;
      field.input.setAttribute("aria-invalid", String(!fieldValid));
      if (!fieldValid) valid = false;
    });
    const success = contactForm.querySelector(".success");
    if (success) success.style.display = valid ? "block" : "none";
    if (valid) contactForm.reset();
  });
  fields.forEach(field => field.input.addEventListener("input", () => {
    field.input.setAttribute("aria-invalid", "false");
    document.getElementById(field.error).textContent = "";
  }));
}

// Lightweight accessible gallery lightbox
const gallery = document.querySelector(".gallery-grid");
if (gallery) {
  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "Gallery image preview");
  lightbox.innerHTML = '<button class="lightbox-close" type="button" aria-label="Close image preview">×</button><div><img alt=""><p class="lightbox-caption"></p></div>';
  document.body.appendChild(lightbox);
  const preview = lightbox.querySelector("img");
  const caption = lightbox.querySelector(".lightbox-caption");
  const closeButton = lightbox.querySelector(".lightbox-close");
  const close = () => { lightbox.classList.remove("open"); document.body.style.overflow = ""; };
  gallery.querySelectorAll("img").forEach(img => {
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", "View larger: " + img.alt);
    const open = () => {
      preview.src = img.src;
      preview.alt = img.alt;
      caption.textContent = img.alt;
      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
      closeButton.focus();
    };
    img.addEventListener("click", open);
    img.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(); }
    });
  });
  closeButton.addEventListener("click", close);
  lightbox.addEventListener("click", event => { if (event.target === lightbox) close(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") close(); });
}
