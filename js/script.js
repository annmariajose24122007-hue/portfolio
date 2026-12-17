/* =========================================================
   Portfolio script (plain JavaScript, no libraries)
   Each numbered block handles one feature.
   ========================================================= */

/* 1. Mobile hamburger menu */
const menuButton = document.querySelector('#menu-toggle');
const navLinks = document.querySelector('#nav-links');

function setMenu(isOpen) {
  navLinks.classList.toggle('open', isOpen);
  menuButton.setAttribute('aria-expanded', isOpen);
  menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
}

menuButton.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navLinks.addEventListener('click', (event) => {
  if (event.target.tagName === 'A') setMenu(false); // close after choosing a link
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

/* Smooth scrolling is done in CSS: html { scroll-behavior: smooth; } */

/* 2. Dark / light mode (the choice is remembered if the browser allows) */
const themeButton = document.querySelector('#theme-toggle');

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.textContent = theme === 'dark' ? '☀️' : '🌙';
  themeButton.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
}

let savedTheme = 'light';
try { savedTheme = localStorage.getItem('theme') || 'light'; } catch (error) { /* storage blocked */ }
setTheme(savedTheme);

themeButton.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  try { localStorage.setItem('theme', next); } catch (error) { /* storage blocked */ }
});

/* 3. Typing animation. Edit these phrases to describe yourself. */
const phrases = ['learning to code', 'building small projects', 'exploring web development', 'curious about computer science'];
const typingText = document.querySelector('#typing');
let phraseIndex = 0;
let letterCount = 0;
let deleting = false;

function type() {
  const phrase = phrases[phraseIndex];
  letterCount += deleting ? -1 : 1;
  typingText.textContent = phrase.slice(0, letterCount);

  let delay = deleting ? 40 : 80;
  if (!deleting && letterCount === phrase.length) {
    deleting = true;
    delay = 1500; // pause on the full phrase
  } else if (deleting && letterCount === 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 300;
  }
  setTimeout(type, delay);
}

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  typingText.textContent = '';
  type();
}

/* 4. Reveal elements as they scroll into view */
const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // animate only once
      }
    });
  }, { threshold: 0.1 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}

/* 5. Highlight the active navigation link, and show the back-to-top button */
const sections = document.querySelectorAll('main section');
const topButton = document.querySelector('#to-top');

function onScroll() {
  let currentId = 'home';
  sections.forEach((section) => {
    // Education has no menu item, so Activities stays highlighted there
    const hasLink = navLinks.querySelector('a[href="#' + section.id + '"]');
    if (hasLink && section.getBoundingClientRect().top <= 140) currentId = section.id;
  });
  // At the very bottom of the page, highlight the last link
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) currentId = 'contact';

  navLinks.querySelectorAll('a').forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
  });
  topButton.classList.toggle('show', window.scrollY > 500);
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
topButton.addEventListener('click', () => window.scrollTo({ top: 0 }));

/* 6. Achievement category filter */
const filterButtons = document.querySelectorAll('.filter');
const achievementCards = document.querySelectorAll('.ach-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const chosen = button.dataset.filter;
    filterButtons.forEach((other) => {
      other.classList.toggle('is-active', other === button);
      other.setAttribute('aria-pressed', other === button);
    });
    achievementCards.forEach((card) => {
      card.hidden = chosen !== 'all' && card.dataset.category !== chosen;
      card.classList.add('visible');
    });
  });
});

/* 7. Project card glow that follows the mouse */
document.querySelectorAll('.project-card').forEach((card) => {
  card.addEventListener('mousemove', (event) => {
    const box = card.getBoundingClientRect();
    card.style.setProperty('--x', (event.clientX - box.left) + 'px');
    card.style.setProperty('--y', (event.clientY - box.top) + 'px');
  });
});

/* 8. Certificate / proof preview window */
const preview = document.querySelector('#preview');
const previewImage = document.querySelector('#preview-img');
const previewTitle = document.querySelector('#preview-title');

document.querySelectorAll('[data-preview]').forEach((button) => {
  button.addEventListener('click', () => {
    previewImage.src = button.dataset.preview; // your image path
    previewImage.alt = button.dataset.title;
    previewTitle.textContent = button.dataset.title;
    preview.showModal();
  });
});
document.querySelector('#preview-close').addEventListener('click', () => preview.close());
preview.addEventListener('click', (event) => {
  if (event.target === preview) preview.close(); // click outside to close
});

/* 9. Friendly message for links you have not filled in yet.
      Once you replace href="#" with a real address, the link works normally. */
const toast = document.querySelector('#toast');
let toastTimer;

document.querySelectorAll('a[data-todo]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (link.getAttribute('href') !== '#') return;
    event.preventDefault();
    toast.textContent = 'Coming soon: ' + link.dataset.todo;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
  });
});

/* 10. Contact form validation */
const form = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

// Returns an error message, or an empty string when the field is fine
function getError(field) {
  const value = field.value.trim();
  if (value === '') return 'Please fill in your ' + field.name + '.';
  if (field.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email, like name@example.com.';
  if (field.name === 'message' && value.length < 10) return 'Please write at least 10 characters.';
  return '';
}

function checkField(field) {
  const message = getError(field);
  field.classList.toggle('invalid', message !== '');
  field.setAttribute('aria-invalid', message !== '');
  document.querySelector('#' + field.id + '-error').textContent = message;
  return message === '';
}

const fields = form.querySelectorAll('input, textarea');
fields.forEach((field) => {
  field.addEventListener('input', () => {
    formStatus.textContent = '';
    if (field.classList.contains('invalid')) checkField(field);
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  let firstInvalid = null;
  fields.forEach((field) => {
    if (!checkField(field) && !firstInvalid) firstInvalid = field;
  });
  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  // The address comes from the email link in the Contact section
  const address = document.querySelector('#my-email').textContent.trim();
  if (address.endsWith('@example.com')) {
    formStatus.textContent = 'Your details look good. Nothing was sent: the site owner has not added an email address yet.';
    return;
  }
  const subject = encodeURIComponent(form.elements.subject.value.trim());
  const body = encodeURIComponent(
    form.elements.message.value.trim() + '\n\nFrom: ' + form.elements.name.value.trim() + ' (' + form.elements.email.value.trim() + ')'
  );
  window.location.href = 'mailto:' + address + '?subject=' + subject + '&body=' + body;
  formStatus.textContent = 'Opening your email app. Press send there to deliver the message.';
});

/* 11. Current year in the footer */
document.querySelector('#year').textContent = new Date().getFullYear();

/* 12. Moving background items.
       To show more or fewer, change ITEMS_PER_SECTION. */
const ITEMS_PER_SECTION = 16;
const shapes = ['circle', 'ring', 'square', 'symbol'];
const colours = ['#E8863A', '#567CBD', '#8FD3CC', '#F4A08A', '#9DB7EC'];
const symbols = ['</>', '{ }', '( )', '#', '01', ';', '++', '=>'];

// A random whole number between min and max
function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

document.querySelectorAll('main section').forEach((section) => {
  const layer = document.createElement('div');
  layer.className = 'motion-layer';
  layer.setAttribute('aria-hidden', 'true'); // decoration only

  for (let i = 0; i < ITEMS_PER_SECTION; i++) {
    const item = document.createElement('span');
    const shape = shapes[i % shapes.length];
    item.className = 'motion-item ' + shape;
    if (shape === 'symbol') item.textContent = symbols[randomBetween(0, symbols.length - 1)];

    // Items alternate between left and right, spread from top to bottom
    item.style.left = (i % 2 === 0 ? randomBetween(1, 22) : randomBetween(74, 96)) + '%';
    item.style.top = (i * (94 / ITEMS_PER_SECTION) + randomBetween(0, 4)) + '%';
    item.style.setProperty('--size', randomBetween(12, 30) + 'px');
    item.style.setProperty('--colour', colours[randomBetween(0, colours.length - 1)]);
    item.style.setProperty('--time', randomBetween(5, 11) + 's');
    item.style.setProperty('--move-x', randomBetween(-80, 80) + 'px');
    item.style.setProperty('--move-y', randomBetween(-90, 90) + 'px');
    layer.appendChild(item);
  }
  section.prepend(layer);
});
