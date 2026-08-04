// Sunshine Montessori Academy - shared site scripts

document.querySelectorAll('.footer-year').forEach(el => {
  el.textContent = new Date().getFullYear();
});

const navbar = document.getElementById('navbar');
function updateNavScroll() {
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 18);
  }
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
    const offset = 110;
    window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    closeMobileMenu();
  });
});

const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.getElementById('mobileMenu');

function closeMobileMenu() {
  if (mobileMenu) mobileMenu.classList.remove('open');
  if (hamburger) hamburger.classList.remove('open');
}
function toggleMenu() {
  if (!mobileMenu || !hamburger) return;
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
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
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), 70);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  reveals.forEach(el => revealObserver.observe(el));
} else {
  reveals.forEach(el => el.classList.add('visible'));
}

function toggleFaq(el) {
  const item = el.parentElement;
  if (item) item.classList.toggle('open');
}
