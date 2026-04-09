const slides = document.querySelector(".slides");
const slide = document.querySelectorAll(".slide");

const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let index = 0;
const totalSlides = slide.length;

// Function to update slide position
function showSlide() {
  slides.style.transform = `translateX(-${index * 800}px)`;
}

// Next button
nextBtn.addEventListener("click", () => {
  index++;
  if (index >= totalSlides) {
    index = 0;
  }
  showSlide();
});

// Prev button
prevBtn.addEventListener("click", () => {
  index--;
  if (index < 0) {
    index = totalSlides - 1;
  }
  showSlide();
});

// Auto slide
setInterval(() => {
  index++;
  if (index >= totalSlides) {
    index = 0;
  }
  showSlide();
}, 3000);