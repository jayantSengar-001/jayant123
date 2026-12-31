
/* =====================================
   NEBULA.exe | JavaScript Engine
===================================== */

// TYPING ANIMATION

const typingText = document.getElementById("typingText");

const phrases = [
  "Aspiring Developer",
  "HTML & CSS Explorer",
  "JavaScript Learner",
  "Python Enthusiast",
  "Future Software Developer"
];

let phraseIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {
  const currentPhrase = phrases[phraseIndex];

  if (!deleting) {
    typingText.textContent = currentPhrase.slice(0, characterIndex + 1);
    characterIndex++;

    if (characterIndex === currentPhrase.length) {
      deleting = true;
      setTimeout(typeEffect, 1500);
      return;
    }
  } else {
    typingText.textContent = currentPhrase.slice(0, characterIndex - 1);
    characterIndex--;

    if (characterIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }

  setTimeout(typeEffect, deleting ? 45 : 90);
}

typeEffect();


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";
});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();


// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
  ".section-heading, .glass-card, .project-card, .hero-content, .hero-visual"
);

revealElements.forEach(element => {
  element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealElements.forEach(element => {
  observer.observe(element);
});


// CONSOLE BRANDING

console.log("%c NEBULA.exe ", 
  "background:#a855f7;color:white;font-size:20px;font-weight:bold;padding:10px;"
);

console.log("%c Welcome to Jayant's Digital Universe 🚀 ",
  "color:#00e5ff;font-size:13px;"
);
