// Learning start date — adjust if needed
const LEARNING_START = new Date('2025-09-01');

// ── Theme toggle ──────────────────────────────────────────
const html = document.documentElement;
const btn  = document.getElementById('theme-toggle');

const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);

btn.addEventListener('click', () => {
  const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('theme', next);
});

function applyTheme(theme) {
  html.dataset.theme = theme;
  btn.textContent   = theme === 'dark' ? '☀️ Світла тема' : '🌙 Темна тема';
}

// ── Days counter ──────────────────────────────────────────
function updateCounter() {
  const now  = new Date();
  const diff = Math.floor((now - LEARNING_START) / (1000 * 60 * 60 * 24));

  document.getElementById('days-count').textContent = diff >= 0 ? diff : 0;

  const fmt = new Intl.DateTimeFormat('uk-UA', { day: 'numeric', month: 'long', year: 'numeric' });
  document.getElementById('start-date-label').textContent =
    `Початок: ${fmt.format(LEARNING_START)}`;
}

updateCounter();

// ── Scroll reveal ─────────────────────────────────────────
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.card, #projects > h2, .project-card').forEach((el) => {
  el.classList.add('reveal');
  observer.observe(el);
});
