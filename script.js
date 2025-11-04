// script.js — small, robust

document.addEventListener('DOMContentLoaded', function () {
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;
  const yearEl = document.getElementById('year');

  // restore theme preference
  const saved = localStorage.getItem('site-theme');
  if (saved === 'light') body.classList.add('light');

  // update button label and aria
  function updateToggle() {
    const isLight = body.classList.contains('light');
    themeToggle.textContent = isLight ? 'Dark' : 'Light';
    themeToggle.setAttribute('aria-pressed', isLight ? 'true' : 'false');
  }
  updateToggle();

  themeToggle.addEventListener('click', function () {
    body.classList.toggle('light');
    const nowLight = body.classList.contains('light');
    localStorage.setItem('site-theme', nowLight ? 'light' : 'dark');
    updateToggle();
  });

  // footer year (if element exists)
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // smooth scroll for same-page links
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
});
