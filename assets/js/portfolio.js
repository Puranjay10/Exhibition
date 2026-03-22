// ===== FILTER =====
const filterBtns = document.querySelectorAll(".filter-btn");
const items = document.querySelectorAll(".portfolio-item");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    items.forEach(item => {
      item.style.display =
        filter === "all" || item.classList.contains(filter)
          ? "block"
          : "none";
    });
  });
});

// ===== LIGHTBOX =====
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeBtn = document.querySelector(".close");
const prevBtn = document.querySelector(".lightbox-nav.prev");
const nextBtn = document.querySelector(".lightbox-nav.next");
const lightboxCounter = document.getElementById("lightboxCounter");

let activeImages = [];
let activeIndex = 0;

function parseImages(item) {
  const imagesAttr = item.dataset.images || "";
  const images = imagesAttr
    .split(",")
    .map(src => src.trim())
    .filter(Boolean);

  if (images.length > 0) return images;

  const fallbackImg = item.querySelector("img");
  return fallbackImg ? [fallbackImg.src] : [];
}

function renderLightboxImage() {
  if (!activeImages.length) return;

  lightboxImg.src = activeImages[activeIndex];
  lightboxCounter.textContent = `${activeIndex + 1} / ${activeImages.length}`;
}

function showNextImage() {
  if (!activeImages.length) return;
  activeIndex = (activeIndex + 1) % activeImages.length;
  renderLightboxImage();
}

function showPrevImage() {
  if (!activeImages.length) return;
  activeIndex = (activeIndex - 1 + activeImages.length) % activeImages.length;
  renderLightboxImage();
}

function closeLightbox() {
  lightbox.style.display = "none";
}

items.forEach(item => {
  item.addEventListener("click", () => {
    activeImages = parseImages(item);
    activeIndex = 0;
    renderLightboxImage();
    lightbox.style.display = "flex";
  });
});

closeBtn.addEventListener("click", closeLightbox);
nextBtn.addEventListener("click", showNextImage);
prevBtn.addEventListener("click", showPrevImage);

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", event => {
  if (lightbox.style.display !== "flex") return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowRight") showNextImage();
  if (event.key === "ArrowLeft") showPrevImage();
});