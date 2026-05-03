// ===== Navigation Toggle =====
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("show");
    menuToggle.classList.toggle("active"); // adds animation effect
  });
}

// ===== Dynamic Year in Footer =====
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// ===== Contact Form Validation =====
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Simple email validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!name || !email || !subject || !message) {
      formMessage.textContent = "⚠ Please fill in all fields.";
      formMessage.style.color = "red";
      return;
    }

    if (!email.match(emailPattern)) {
      formMessage.textContent = "⚠ Please enter a valid email address.";
      formMessage.style.color = "red";
      return;
    }

    // Success feedback
    formMessage.textContent = "✅ Message sent successfully! We'll get back to you soon.";
    formMessage.style.color = "green";

    // Reset form
    contactForm.reset();
  });
}

// ===== Back to Top Button =====
const backToTop = document.getElementById("backToTop");
if (backToTop) {
  window.addEventListener("scroll", () => {
    backToTop.style.display = window.scrollY > 300 ? "block" : "none";
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ===== Specials Highlight (Optional) =====
const specials = document.querySelectorAll(".special-item");
specials.forEach(item => {
  item.addEventListener("mouseenter", () => {
    item.classList.add("highlight");
  });
  item.addEventListener("mouseleave", () => {
    item.classList.remove("highlight");
  });
});
