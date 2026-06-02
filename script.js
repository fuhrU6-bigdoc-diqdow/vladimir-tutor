const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');

if (burger && nav) {
  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });
}

const header = document.querySelector('.site-header');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (!header) return;
  header.style.transform = y > 20 ? 'translateY(-2px)' : 'translateY(0)';
  header.style.boxShadow = y > 20 ? '0 18px 44px rgba(7, 27, 61, .12)' : '0 12px 32px rgba(7, 27, 61, .08)';
  lastScroll = y;
}, { passive: true });
