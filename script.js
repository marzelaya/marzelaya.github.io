const parallaxSections = document.querySelectorAll(".parallax-section");
const parallaxElements = document.querySelectorAll("[data-parallax-element]");
const floatingBookBtn = document.querySelector(".floating-book-btn");
const heroSection = document.querySelector(".hero");
const carousel = document.querySelector("[data-carousel]");

const updateParallax = () => {
  parallaxSections.forEach((section) => {
    const speed = Number(section.dataset.parallaxSpeed || 0.12);
    const rect = section.getBoundingClientRect();
    const offset = rect.top * speed;

    section.style.backgroundPosition = `center calc(50% + ${offset}px)`;
  });

  parallaxElements.forEach((element) => {
    const speed = Number(element.dataset.parallaxSpeed || 0.06);
    const rect = element.getBoundingClientRect();
    const viewportCenter = window.innerHeight / 2;
    const distanceFromCenter = rect.top + rect.height / 2 - viewportCenter;
    const offset = distanceFromCenter * speed * -0.7;

    if (element.classList.contains("media-parallax")) {
      element.style.transform = `translate3d(0, ${offset}px, 0) scale(1.08)`;
      return;
    }

    element.style.transform = `translate3d(0, ${offset * 0.45}px, 0)`;
  });
};

const updateFloatingButton = () => {
  if (!floatingBookBtn || !heroSection) {
    return;
  }

  const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
  const shouldShow = window.scrollY > heroBottom - 120;

  floatingBookBtn.classList.toggle("is-visible", shouldShow);
};

let ticking = false;

const onScroll = () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      updateParallax();
      updateFloatingButton();
      ticking = false;
    });
    ticking = true;
  }
};

updateParallax();
updateFloatingButton();
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", () => {
  updateParallax();
  updateFloatingButton();
});

if (carousel) {
  const track = carousel.querySelector(".carousel-track");
  const slides = Array.from(carousel.querySelectorAll(".carousel-slide"));
  const prevButton = carousel.querySelector(".carousel-arrow.prev");
  const nextButton = carousel.querySelector(".carousel-arrow.next");
  const dots = Array.from(document.querySelectorAll(".carousel-dots button"));
  let currentIndex = 0;

  const updateCarousel = (index) => {
    currentIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === currentIndex);
    });

    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === currentIndex);
    });
  };

  prevButton?.addEventListener("click", () => updateCarousel(currentIndex - 1));
  nextButton?.addEventListener("click", () => updateCarousel(currentIndex + 1));

  dots.forEach((dot, dotIndex) => {
    dot.addEventListener("click", () => updateCarousel(dotIndex));
  });

  updateCarousel(0);
}
