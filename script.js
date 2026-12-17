"use strict";

/* Mobile menu */
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

function closeMenu() {
  mainNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
}

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("click", (event) => {
  if (
    mainNav.classList.contains("is-open") &&
    !mainNav.contains(event.target) &&
    !menuToggle.contains(event.target)
  ) {
    closeMenu();
  }
});

/* Working process accordion: one panel open at a time */
const accordionItems = document.querySelectorAll(".accordion-item");

accordionItems.forEach((item) => {
  const trigger = item.querySelector(".accordion-trigger");
  const panel = item.querySelector(".accordion-panel");

  trigger.addEventListener("click", () => {
    const wasOpen = item.classList.contains("is-open");

    accordionItems.forEach((other) => {
      other.classList.remove("is-open");
      other.querySelector(".accordion-trigger").setAttribute("aria-expanded", "false");
      other.querySelector(".accordion-panel").hidden = true;
    });

    if (!wasOpen) {
      item.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
      panel.hidden = false;
    }
  });
});

/* Helpers */
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setMessage(element, text, type) {
  element.textContent = text;
  element.classList.remove("is-error", "is-success");
  if (type) element.classList.add(type === "error" ? "is-error" : "is-success");
}

function markInvalid(input, invalid) {
  input.classList.toggle("is-invalid", invalid);
  input.setAttribute("aria-invalid", String(invalid));
}

/* Contact form */
const contactForm = document.getElementById("contactForm");
const contactMessageBox = document.getElementById("contactMessageBox");
const nameInput = document.getElementById("contactName");
const emailInput = document.getElementById("contactEmail");
const messageInput = document.getElementById("contactMessage");

[nameInput, emailInput, messageInput].forEach((input) => {
  input.addEventListener("input", () => markInvalid(input, false));
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();
  const intent = contactForm.querySelector('input[name="intent"]:checked').value;

  markInvalid(nameInput, name.length < 2);
  markInvalid(emailInput, !emailPattern.test(email));
  markInvalid(messageInput, message.length < 5);

  if (name.length < 2) {
    setMessage(contactMessageBox, "Please enter your name.", "error");
    nameInput.focus();
    return;
  }
  if (!emailPattern.test(email)) {
    setMessage(contactMessageBox, "Please enter a valid email address.", "error");
    emailInput.focus();
    return;
  }
  if (message.length < 5) {
    setMessage(contactMessageBox, "Please write a short message so we know how to help.", "error");
    messageInput.focus();
    return;
  }

  setMessage(
    contactMessageBox,
    intent === "Get a Quote"
      ? `Thanks, ${name}! Your quote request is in — we will reply to ${email} shortly.`
      : `Thanks, ${name}! Your message has been sent — we will reply to ${email} shortly.`,
    "success"
  );
  contactForm.reset();
  [nameInput, emailInput, messageInput].forEach((input) => markInvalid(input, false));
});

/* Newsletter form */
const newsletterForm = document.getElementById("newsletterForm");
const newsletterEmail = document.getElementById("newsletterEmail");
const newsletterMessage = document.getElementById("newsletterMessage");

newsletterEmail.addEventListener("input", () => markInvalid(newsletterEmail, false));

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = newsletterEmail.value.trim();

  if (!emailPattern.test(email)) {
    markInvalid(newsletterEmail, true);
    setMessage(newsletterMessage, "Please enter a valid email address.", "error");
    newsletterEmail.focus();
    return;
  }

  markInvalid(newsletterEmail, false);
  setMessage(newsletterMessage, "You are subscribed — welcome aboard!", "success");
  newsletterForm.reset();
});

/* Privacy policy modal */
const privacyModal = document.getElementById("privacyModal");
const privacyOpen = document.getElementById("privacyOpen");
const privacyClose = document.getElementById("privacyClose");
const privacyDone = document.getElementById("privacyDone");

function openPrivacy() {
  privacyModal.hidden = false;
  privacyClose.focus();
}

function closePrivacy() {
  privacyModal.hidden = true;
  privacyOpen.focus();
}

privacyOpen.addEventListener("click", openPrivacy);
privacyClose.addEventListener("click", closePrivacy);
privacyDone.addEventListener("click", closePrivacy);

privacyModal.addEventListener("click", (event) => {
  if (event.target === privacyModal) closePrivacy();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!privacyModal.hidden) closePrivacy();
    closeMenu();
  }
});
