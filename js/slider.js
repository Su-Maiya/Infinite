const heroSlides = Array.from(document.querySelectorAll('.hero-slide'));
let currentSlide = 0;

if (heroSlides.length) {
  setInterval(() => {
    heroSlides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % heroSlides.length;
    heroSlides[currentSlide].classList.add('active');
  }, 6000);
}

const testimonialCards = Array.from(document.querySelectorAll('.testimonial-card'));
let currentTestimonial = 0;

if (testimonialCards.length) {
  setInterval(() => {
    testimonialCards.forEach((card) => card.classList.remove('active'));
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    testimonialCards[currentTestimonial].classList.add('active');
  }, 5000);
}
