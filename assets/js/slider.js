// ================= INTRO IMAGE SLIDER =================
const introImages = [
  "assets/images/home-intro-1.jpg",
  "assets/images/home-intro-2.jpg",
  "assets/images/home-intro-3.jpg"
];

let currentIntro = 0;
const introImg = document.querySelector(".intro-image img");

if (introImg) {
  setInterval(() => {
    currentIntro = (currentIntro + 1) % introImages.length;
    introImg.style.opacity = "0";

    setTimeout(() => {
      introImg.src = introImages[currentIntro];
      introImg.style.opacity = "1";
    }, 300);
  }, 4000);
}