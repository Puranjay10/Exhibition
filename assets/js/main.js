// ================= STICKY HEADER SHADOW =================
const header = document.querySelector(".site-header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
  } else {
    header.style.boxShadow = "none";
  }
});

// ================= SMOOTH SCROLL =================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      ?.scrollIntoView({ behavior: "smooth" });
  });
});

// ================= MOBILE MENU =================
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

// ================= SCROLL REVEAL =================
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach(el => revealObserver.observe(el));

// ===== ACTIVE NAV LINK =====
const currentPage = location.pathname.split("/").pop();

document.querySelectorAll(".nav-links a").forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.style.color = "#c2185b";
    link.style.fontWeight = "600";
  }
});

// ===== SCROLL TO TOP =====
const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
  scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== Intro Image Crossfade (Reference-style) =====
const introImages = [
  "assets/images/intro-1.jpg",
  "assets/images/intro-2.jpg",
  "assets/images/intro-3.jpg"
];

const introImg = document.getElementById("introImage");
let introIndex = 0;

if (introImg) {
  setInterval(() => {
    introIndex = (introIndex + 1) % introImages.length;
    introImg.style.opacity = "0";

    setTimeout(() => {
      introImg.src = introImages[introIndex];
      introImg.style.opacity = "1";
    }, 600);
  }, 5000);
}
