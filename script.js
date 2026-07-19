
const slides = document.querySelector(".slides");
const dots = document.querySelectorAll(".dot");
const prevBtn = document.querySelector(".hero-prev");
const nextBtn = document.querySelector(".hero-next");

let current = 0;
const total = dots.length;

function goToSlide(index) {
  current = (index + total) % total;
  slides.style.transform = `translateX(-${current * 100}%)`;
  dots.forEach((d) => d.classList.remove("active"));
  dots[current].classList.add("active");
}

prevBtn.addEventListener("click", () => goToSlide(current - 1));
nextBtn.addEventListener("click", () => goToSlide(current + 1));
dots.forEach((dot, i) => dot.addEventListener("click", () => goToSlide(i)));
window.addEventListener("resize", () => {
  goToSlide(current);
});
let heroAutoSlide = setInterval(() => {
  goToSlide(current + 1);
}, 2500);

function resetHeroAutoSlide() {
  clearInterval(heroAutoSlide);
  heroAutoSlide = setInterval(() => {
    goToSlide(current + 1);
  }, 2500);
}

prevBtn.addEventListener("click", resetHeroAutoSlide);
nextBtn.addEventListener("click", resetHeroAutoSlide);
dots.forEach((dot) => dot.addEventListener("click", resetHeroAutoSlide));
// Products slider
// Products slider
document.querySelectorAll(".products-slider-wrapper").forEach((wrapper) => {
  const outer = wrapper.querySelector(".product-grid-outer");
  const productGrid = wrapper.querySelector(".product-grid");
  const prevBtn = wrapper.querySelector(".prod-prev");
  const nextBtn = wrapper.querySelector(".prod-next");
  const cards = productGrid.querySelectorAll(".product-card");
  const totalCards = cards.length;

  let current = 0;

  function getCardWidth() {
    const style = getComputedStyle(productGrid);
    const gap = parseFloat(style.gap) || 0;
    return cards[0].offsetWidth + gap;
  }

  function getVisibleCards() {
    const visible = Math.round(outer.offsetWidth / getCardWidth());
    return Math.max(visible, 1);
  }

  function getStep(visible) {
    return visible >= 3 ? 1 : visible;
  }

  function updateSlide() {
    const cardWidth = getCardWidth();
    productGrid.style.transform = `translateX(-${current * cardWidth}px)`;
  }

  nextBtn.addEventListener("click", () => {
    const visible = getVisibleCards();
    const step = getStep(visible);
    const maxIndex = Math.max(totalCards - visible, 0);
    current = Math.min(current + step, maxIndex);
    updateSlide();
  });

  prevBtn.addEventListener("click", () => {
    const visible = getVisibleCards();
    const step = getStep(visible);
    current = Math.max(current - step, 0);
    updateSlide();
  });

  window.addEventListener("resize", () => {
    current = 0;
    updateSlide();
  });
});
// darkmode
const cards = document.querySelectorAll(".product-card");

cards.forEach((card) => {
  const img = card.querySelector(".product-image");

  const whiteBtn = card.querySelector(".white");
  const blackBtn = card.querySelector(".black");
  const blue = card.querySelector(".blue");

  if (blue) {
    blue.addEventListener("click", () => {
      img.src = img.dataset.blue;
    });
  }

  if (whiteBtn) {
    whiteBtn.addEventListener("click", () => {
      img.src = img.dataset.white;
    });
  }

  if (blackBtn) {
    blackBtn.addEventListener("click", () => {
      img.src = img.dataset.black;
    });
  }
});

lottie.loadAnimation({
  container: document.getElementById("truck"),
  renderer: "svg",
  loop: true,
  autoplay: true,
  path: "lottie.2/Delivery Truck_Loading_Exporting.json",
});
console.log("Lottie Loaded");
console.log(document.getElementById("truck"));

lottie.loadAnimation({
  container: document.getElementById("truck"),
  renderer: "svg",
  loop: true,
  autoplay: true,
  path: "./lottie.2/truck.json",
});
lottie.loadAnimation({
  container: document.getElementById("customer"),
  renderer: "svg",
  loop: true,
  autoplay: true,
  path: "lottie.2/Bestseller.json",
});
lottie.loadAnimation({
  container: document.getElementById("warranty"),
  renderer: "svg",
  loop: true,
  autoplay: true,
  path: "lottie.2/winner.json",
});
lottie.loadAnimation({
  container: document.getElementById("certified"),
  renderer: "svg",
  loop: true,
  autoplay: true,
  path: "lottie.2/Cert.json",
});
const track = document.querySelector(".banner-track");
const banner = document.querySelectorAll(".banner-card");

let index = 0;

const cardsWidth = banner[0].offsetWidth + 20; 

setInterval(() => {
  index++;

  track.style.transform = `translateX(-${index * cardsWidth}px)`;

  if (index >= banner.length - 2) {
    setTimeout(() => {
      track.style.transition = "none";
      track.style.transform = "translateX(0)";
      index = 0;

      setTimeout(() => {
        track.style.transition = "transform .8s ease";
      }, 50);
    }, 800);
  }
}, 2000);
// another slider
const bestTrack = document.querySelector(".best-slider-track");
const bestSlides = document.querySelectorAll(".best-slider-track img");
const bestPrev = document.querySelector(".best-left");
const bestNext = document.querySelector(".best-right");
const bestDots = document.querySelectorAll(".best-slider-dot");
let bestIndex = 0;
let direction = 1;

function updateBestSlider() {
  bestTrack.style.transform = `translateX(-${bestIndex * 100}%)`;

  bestDots.forEach(dot => dot.classList.remove("active"));
  bestDots[bestIndex].classList.add("active");
}

setInterval(() => {

  if (bestIndex === bestSlides.length - 1) {
    direction = -1;
  }

  if (bestIndex === 0) {
    direction = 1;
  }

  bestIndex += direction;
  updateBestSlider();

}, 4000);

function toggleFooter(el) {
  const links = el.nextElementSibling;
  const arrow = el.querySelector(".arrow");

  if (links.style.display === "block") {
    links.style.display = "none";
    arrow.classList.remove("rotated");
  } else {
    links.style.display = "block";
    arrow.classList.add("rotated");
  }
}