const revealElements = Array.from(document.querySelectorAll('.reveal'));
const counters = Array.from(document.querySelectorAll('[data-counter]'));
const compareRange = document.querySelector('.compare-range');
const compareAfter = document.querySelector('.compare-after');
const compareDivider = document.querySelector('.compare-divider');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((element) => revealObserver.observe(element));

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const counter = entry.target;
      const target = Number(counter.dataset.counter || 0);
      let current = 0;
      const duration = 1400;
      const startTime = performance.now();

      const step = (time) => {
        const progress = Math.min((time - startTime) / duration, 1);
        current = Math.floor(progress * target);
        counter.textContent = current.toLocaleString();
        if (progress < 1) requestAnimationFrame(step);
      };

      requestAnimationFrame(step);
      counterObserver.unobserve(counter);
    });
  },
  { threshold: 0.6 }
);

counters.forEach((counter) => counterObserver.observe(counter));

compareRange?.addEventListener('input', (event) => {
  const value = event.target.value;
  compareAfter.style.clipPath = `inset(0 0 0 ${value}%)`;
  compareDivider.style.left = `${value}%`;
});
