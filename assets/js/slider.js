// ================= HERO BACKGROUND SLIDER =================
const heroImages = [
  "assets/images/hero-1.jpg",
  "assets/images/hero-2.jpg",
  "assets/images/hero-3.jpg"
];

// preload
heroImages.forEach(src => {
  const img = new Image();
  img.src = src;
});

const hero = document.querySelector(".hero");
let heroIndex = 0;

if (hero) {
  setInterval(() => {
    heroIndex = (heroIndex + 1) % heroImages.length;

    hero.style.background = `
      linear-gradient(
        rgba(0, 0, 0, 0.15),
        rgba(0, 0, 0, 0.75)
      ),
      url("${heroImages[heroIndex]}") center / cover no-repeat
    `;
  }, 3000);
}