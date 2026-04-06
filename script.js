const slides = document.querySelector(".slides");
const totalSlides = document.querySelectorAll(".slide").length;

const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
const dotsContainer = document.querySelector(".dots");

let index = 0;

function updateSlider() {
  slides.style.transform = `translateX(-${index * 100}%)`;

  // update dots
  const dots = document.querySelectorAll(".dot");
  dots.forEach(dot => dot.classList.remove("active"));

  if (dots[index]) {
    dots[index].classList.add("active");
  }
}

/* ---------- NEXT BUTTON ---------- */
nextBtn.onclick = function () {
  index++;
  if (index >= totalSlides) {
    index = 0;
  }
  updateSlider();
};

prevBtn.onclick = function () {
  index--;
  if (index < 0) {
    index = totalSlides - 1;
  }
  updateSlider();
};

/* ---------- AUTOPLAY ---------- */
setInterval(function () {
  index++;
  if (index >= totalSlides) {
    index = 0;
  }
  updateSlider();
}, 3000);

/* ---------- CREATE DOTS ---------- */
for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement("span");
  dot.classList.add("dot");

  if (i === 0) {
    dot.classList.add("active");
  }

  dot.onclick = function () {
    index = i;
    updateSlider();
  };

  dotsContainer.appendChild(dot);
}
