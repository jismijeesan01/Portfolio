// JISMI JEESAN — PORTFOLIO INTERACTIONS
// Beginner-friendly vanilla JavaScript. No external libraries.

// 1. Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  const isOpen = navLinks.classList.contains("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

// 2. Highlight the navigation item for the section in view
const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
      });
    }
  });
}, { rootMargin: "-30% 0px -60% 0px" });

sections.forEach((section) => sectionObserver.observe(section));

// 3. Typing animation in the hero section
const typingText = document.getElementById("typing-text");
const roles = [
  "Work-Integrated BCA Student",
  "Generative AI Enthusiast",
  "Technology Learner",
  "Aspiring Developer"
];
let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeAnimation() {
  const currentRole = roles[roleIndex];

  if (deleting) {
    characterIndex--;
    typingText.textContent = currentRole.substring(0, characterIndex);
  } else {
    characterIndex++;
    typingText.textContent = currentRole.substring(0, characterIndex);
  }

  let delay = deleting ? 45 : 85;

  if (!deleting && characterIndex === currentRole.length) {
    deleting = true;
    delay = 1400;
  } else if (deleting && characterIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  }

  setTimeout(typeAnimation, delay);
}
typeAnimation();

// 4. Reveal sections as they enter the viewport
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealElements.forEach((element) => revealObserver.observe(element));

// 5. Dark/light theme toggle
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const lightMode = document.body.classList.contains("light-theme");
  themeToggle.textContent = lightMode ? "☾" : "☀";
  themeToggle.setAttribute("aria-label", lightMode ? "Switch to dark theme" : "Switch to light theme");
});

// 6. Back-to-top button
const backToTop = document.getElementById("back-to-top");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 400);
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 7. Certificate details popup
const certificateButtons = document.querySelectorAll(".certificate-btn");
const certificateModal = document.getElementById("certificate-modal");
const modalTitle = document.getElementById("modal-title");
const modalOrg = document.getElementById("modal-org");
const modalDate = document.getElementById("modal-date");
const modalClose = document.getElementById("modal-close");
let previousFocus = null;

certificateButtons.forEach((button) => {
  button.addEventListener("click", () => {
    previousFocus = button;
    modalTitle.textContent = button.dataset.title;
    modalOrg.textContent = "Organization: " + button.dataset.org;
    modalDate.textContent = "Completion Date: " + button.dataset.date;
    certificateModal.hidden = false;
    modalClose.focus();
  });
});

function closeCertificateModal() {
  certificateModal.hidden = true;
  if (previousFocus) previousFocus.focus();
}
modalClose.addEventListener("click", closeCertificateModal);

certificateModal.addEventListener("click", (event) => {
  if (event.target === certificateModal) closeCertificateModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !certificateModal.hidden) closeCertificateModal();
});

// 8. Contact form validation (front-end demo only; no message is sent)
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !subject || !message) {
    formStatus.textContent = "Please fill in all the required fields.";
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    formStatus.textContent = "Please enter a valid email address.";
    return;
  }

  formStatus.textContent = "Your details are valid. This is a demo form; no message was sent.";
  contactForm.reset();
});

// 9. Update the copyright year automatically
document.getElementById("year").textContent = new Date().getFullYear();

// 10. Sample live-demo links should not jump to the top of the page
document.querySelectorAll(".demo-placeholder").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Add your deployed project URL here after completing the project.");
  });
});
