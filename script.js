'use strict';

const themeBtn = document.getElementById('themeBtn');
const themeLabel = document.getElementById('themeLabel');

const filterSelect = document.getElementById('filterSelect');
const cardsWrap = document.getElementById('cards');

const contactForm = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

function setTheme(theme) {
  const mode = theme === 'dark' ? 'dark' : 'light';
  document.body.classList.toggle('dark', mode === 'dark');
  themeLabel.textContent = mode;
  localStorage.setItem('p10_theme', mode);
}

function applySavedTheme() {
  const saved = localStorage.getItem('p10_theme') || 'light';
  setTheme(saved);
}

function applyFilter(value) {
  const cards = cardsWrap.querySelectorAll('.card');
  cards.forEach((card) => {
    const tag = card.dataset.tag;
    const show = value === 'all' || tag === value;
    card.classList.toggle('hidden', !show);
  });
}

applySavedTheme();
applyFilter('all');

themeBtn.addEventListener('click', () => {
  const current = document.body.classList.contains('dark') ? 'dark' : 'light';
  setTheme(current === 'dark' ? 'light' : 'dark');
});

filterSelect.addEventListener('change', () => {
  applyFilter(filterSelect.value);
});

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();

  if (!name || !email) {
    formMsg.textContent = 'Заполни имя и email.';
    return;
  }

  formMsg.textContent = `Спасибо, ${name}! Заявка отправлена (демо).`;
  contactForm.reset();
});
