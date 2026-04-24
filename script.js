const carousel = document.querySelector(".projects-carousel");
const slides = [...document.querySelectorAll(".project-slide")];
const buttons = document.querySelectorAll(".carousel-button");
const progressItems = document.querySelectorAll(".project-progress span");
const activeIndex = document.querySelector("[data-active-index]");
const activeTitle = document.querySelector("[data-active-title]");
const activeDetail = document.querySelector("[data-active-detail]");

let activeSlide = 0;
let isDragging = false;
let dragStartX = 0;
let scrollStartX = 0;

function updateProject(index) {
  activeSlide = Math.max(0, Math.min(index, slides.length - 1));
  const slide = slides[activeSlide];

  slides.forEach((item, itemIndex) => {
    item.classList.toggle("is-active", itemIndex === activeSlide);
  });

  progressItems.forEach((item, itemIndex) => {
    item.classList.toggle("is-active", itemIndex === activeSlide);
  });

  activeIndex.textContent = `${slide.dataset.index} / ${slide.dataset.year}`;
  activeTitle.textContent = slide.dataset.title;
  activeDetail.textContent = `${slide.dataset.type} · ${slide.dataset.stack}`;
}

function scrollToProject(index) {
  const nextIndex = Math.max(0, Math.min(index, slides.length - 1));
  slides[nextIndex].scrollIntoView({
    behavior: "smooth",
    block: "nearest",
    inline: "start",
  });
  updateProject(nextIndex);
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    scrollToProject(activeSlide + Number(button.dataset.direction));
  });
});

slides.forEach((slide, index) => {
  slide.addEventListener("click", () => scrollToProject(index));
  slide.addEventListener("focusin", () => updateProject(index));
});

carousel.addEventListener("pointerdown", (event) => {
  isDragging = true;
  dragStartX = event.clientX;
  scrollStartX = carousel.scrollLeft;
  carousel.classList.add("is-dragging");
  carousel.setPointerCapture(event.pointerId);
});

carousel.addEventListener("pointermove", (event) => {
  if (!isDragging) return;
  carousel.scrollLeft = scrollStartX - (event.clientX - dragStartX);
});

carousel.addEventListener("pointerup", () => {
  isDragging = false;
  carousel.classList.remove("is-dragging");
});

carousel.addEventListener("scroll", () => {
  const carouselLeft = carousel.getBoundingClientRect().left;
  const closestIndex = slides.reduce((closest, slide, index) => {
    const distance = Math.abs(slide.getBoundingClientRect().left - carouselLeft);
    return distance < closest.distance ? { distance, index } : closest;
  }, { distance: Infinity, index: activeSlide }).index;

  if (closestIndex !== activeSlide) {
    updateProject(closestIndex);
  }
});

updateProject(0);
