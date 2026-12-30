// Mobile Navigation
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
menuBtn.addEventListener("click", function() {
  navMenu.classList.toggle("show");
  menuBtn.textContent = navMenu.classList.contains("show")
    ? "✕"
    : "☰";
});
// Close menu after clicking navigation
document.querySelectorAll("#navMenu a").forEach(function(link) {
  link.addEventListener("click", function() {
    navMenu.classList.remove("show");
    menuBtn.textContent = "☰";
  });
});
// Contact Form - Open Email Application
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const inputs = this.querySelectorAll("input, textarea");
  const name = inputs[0].value;
  const email = inputs[1].value;
  const message = inputs[2].value;
  // Replace with your real email address
  const myEmail = "your.email@example.com";
  const subject = encodeURIComponent("Website Contact from " + name);
  const body = encodeURIComponent(
    "Name: " + name +
    "\nEmail: " + email +
    "\nMessage: " + message
  );
  window.location.href =
    "mailto:" + myEmail +
    "?subject=" + subject +
    "&body=" + body;
});
// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
  anchor.addEventListener("click", function(event) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});