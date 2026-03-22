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
// ===== Scroll To Top Button =====
const scrollBtn = document.getElementById("scrollTopBtn");

if (scrollBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      scrollBtn.style.display = "block";
    } else {
      scrollBtn.style.display = "none";
    }
  });

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// ===== Intro Image Crossfade (Reference-style) =====
const introImages = [
  "assets/images/intro-1.jpg",
  "assets/images/intro-2.jpg",
  "assets/images/intro-3.jpg"
];

// 🔥 preload
introImages.forEach(src => {
  const img = new Image();
  img.src = src;
});

const introImg = document.getElementById("introImage");
let introIndex = 0;

if (introImg) {
  setInterval(() => {
    introIndex = (introIndex + 1) % introImages.length;

    introImg.style.opacity = "0";

    setTimeout(() => {
      introImg.src = introImages[introIndex];
      introImg.style.opacity = "1";
    }, 400);

  }, 3000);
}

// ================= STATS COUNT-UP (FINAL FIX) =================
document.addEventListener("DOMContentLoaded", () => {

  const statsSection = document.querySelector(".stats-bar");
  const counters = document.querySelectorAll(".counter");

  function animateCounter(counter) {
    const target = parseInt(counter.dataset.target, 10);
    if (isNaN(target)) return;

    const duration = 1200;
    const startTime = performance.now();

    counter.textContent = "0";

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Smooth ease-out
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(easeOut * target);

      counter.textContent = value;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = target;
      }
    }

    requestAnimationFrame(update);
  }

  /* Scroll animation (once) */
  let started = false;

  if (statsSection) {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !started) {
        counters.forEach(counter => animateCounter(counter));
        started = true;
      }
    }, { threshold: 0.4 });

    observer.observe(statsSection);
  }

  /* Hover re-trigger (ONLY that stat) */
  document.querySelectorAll(".stat[data-counter]").forEach(stat => {
    const counter = stat.querySelector(".counter");

    stat.addEventListener("mouseenter", () => {
      animateCounter(counter); // only this one
    });
  });

});

// ===== STAGGERED REVEAL =====
const revealItems = document.querySelectorAll(".process-preview .reveal");

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${index * 0.15}s`;
});