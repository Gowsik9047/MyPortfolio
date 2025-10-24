// Mobile nav toggle
const toggle = document.getElementById('mobile-nav-toggle');
const nav = document.getElementById('nav-list');
toggle?.addEventListener('click', () => {
  const expanded = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!expanded));
  // nav.classList.toggle('show');
});
document.getElementById('year').textContent = new Date().getFullYear().toString();