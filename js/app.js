const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const cursorGlow = document.querySelector('.cursor-glow');
const scrollProgress = document.querySelector('.scroll-progress');
const loadingScreen = document.querySelector('.loading-screen');
const backToTop = document.querySelector('.back-to-top');
const form = document.querySelector('.contact-form');
const formFeedback = document.querySelector('.form-feedback');

window.addEventListener('load', () => {
  loadingScreen.classList.add('hidden');
  setTimeout(() => loadingScreen.remove(), 650);
});

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;

  if (scrollTop > 80) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

navToggle?.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

siteNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
  });
});

backToTop?.addEventListener('click', (event) => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const buttons = document.querySelectorAll('.magnet');
buttons.forEach((button) => {
  button.addEventListener('mousemove', (event) => {
    const rect = button.getBoundingClientRect();
    const offsetX = event.clientX - rect.left;
    const offsetY = event.clientY - rect.top;
    const xPercent = (offsetX / rect.width - 0.5) * 10;
    const yPercent = (offsetY / rect.height - 0.5) * 10;
    button.style.transform = `translate(${xPercent}px, ${yPercent}px)`;
  });

  button.addEventListener('mouseleave', () => {
    button.style.transform = '';
  });

  button.addEventListener('click', () => {
    button.classList.add('ripple');
    setTimeout(() => button.classList.remove('ripple'), 650);
  });
});

window.addEventListener('mousemove', (event) => {
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

document.addEventListener('mouseleave', () => {
  cursorGlow.style.opacity = '0';
});

document.addEventListener('mouseenter', () => {
  cursorGlow.style.opacity = '1';
});

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = form.querySelector('#name').value.trim();
  const email = form.querySelector('#email').value.trim();
  const message = form.querySelector('#message').value.trim();

  if (!name || !email || !message) {
    formFeedback.textContent = 'Please complete the required fields.';
    return;
  }

  if (!email.includes('@')) {
    formFeedback.textContent = 'Please enter a valid email address.';
    return;
  }

  formFeedback.textContent = 'Thank you. An INFINITE consultant will contact you shortly.';
  form.reset();
});
