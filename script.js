// 1. Dark / light mode
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("light-mode");
  const isLightMode = document.body.classList.contains("light-mode");

  themeToggle.textContent = isLightMode ? "☾ Dark mode" : "☀ Light mode";
  themeToggle.setAttribute(
    "aria-label",
    isLightMode ? "Switch to dark mode" : "Switch to light mode"
  );
});

// 2. Contact form email validation
const contactForm = document.getElementById("contactForm");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const emailValue = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (emailValue === "") {
    emailError.textContent = "Please enter your email address.";
    formStatus.textContent = "";
    emailInput.focus();
  } else if (!emailPattern.test(emailValue)) {
    emailError.textContent = "Please enter a valid email address.";
    formStatus.textContent = "";
    emailInput.focus();
  } else {
    emailError.textContent = "";
    formStatus.textContent = "Email looks valid! This demo form is not connected to a server.";
    contactForm.reset();
  }
});

// Clear the email error when the user edits the field
emailInput.addEventListener("input", function () {
  emailError.textContent = "";
});

// 3. Back-to-top button
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
