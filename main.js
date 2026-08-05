// Sunshine Academy — shared site scripts

document.querySelectorAll('.footer-year').forEach(el => {
  el.textContent = new Date().getFullYear();
});

const navbar = document.getElementById('navbar');
function updateNavScroll() {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 12);
}
window.addEventListener('scroll', updateNavScroll, { passive: true });
updateNavScroll();

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const offset = 88;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
    closeMobileMenu();
  });
});

const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.getElementById('mobileMenu');

function closeMobileMenu() {
  if (mobileMenu) mobileMenu.classList.remove('open');
  if (hamburger) {
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-label', 'Open menu');
  }
}

function toggleMenu() {
  if (!mobileMenu || !hamburger) return;
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
}

document.addEventListener('click', e => {
  if (
    mobileMenu &&
    hamburger &&
    mobileMenu.classList.contains('open') &&
    !mobileMenu.contains(e.target) &&
    !hamburger.contains(e.target)
  ) {
    closeMobileMenu();
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMobileMenu();
});

const reveals = document.querySelectorAll('.reveal');
if (reveals.length && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach(el => observer.observe(el));
} else {
  reveals.forEach(el => el.classList.add('visible'));
}

function toggleFaq(el) {
  const item = el.parentElement;
  if (!item) return;
  const open = item.classList.contains('open');
  item.parentElement.querySelectorAll('.faq-item.open').forEach(i => {
    if (i !== item) i.classList.remove('open');
  });
  item.classList.toggle('open', !open);
}
