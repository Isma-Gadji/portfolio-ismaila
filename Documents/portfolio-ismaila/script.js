/* ═══════════════════════════════════════════════════
   PORTFOLIO — Ismaila Gadji
   script.js — Language switching + animations
══════════════════════════════════════════════════════ */

/* ── Language helpers ──────────────────────────────── */
function getLang() {
  return localStorage.getItem('portfolio_lang') || 'fr';
}

function setLang(lang) {
  localStorage.setItem('portfolio_lang', lang);
  applyTranslations(lang);
  updateLangButtons(lang);
  document.documentElement.lang = lang;
}

function applyTranslations(lang) {
  var dict = window.i18n && window.i18n[lang];
  if (!dict) return;
  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    var key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });
}

function updateLangButtons(lang) {
  document.querySelectorAll('.lang-btn').forEach(function(btn) {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });
}

/* ── Active nav link ───────────────────────────────── */
function setActiveNav() {
  var filename = window.location.pathname.split('/').pop() || 'index.html';
  if (filename === '') filename = 'index.html';
  document.querySelectorAll('.nav a').forEach(function(link) {
    var href = link.getAttribute('href');
    link.classList.toggle('active', href === filename);
  });
}

/* ── Reveal on scroll ──────────────────────────────── */
function initReveal() {
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(function(el) {
    observer.observe(el);
  });
}

/* ── Skill bar animation ───────────────────────────── */
function initSkillBars() {
  var bars = document.querySelectorAll('.skill-bar-fill');
  if (!bars.length) return;
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var fill = entry.target;
        var target = fill.getAttribute('data-width') || '0%';
        setTimeout(function() {
          fill.style.width = target;
        }, 120);
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(function(bar) { observer.observe(bar); });
}

/* ── Year ──────────────────────────────────────────── */
function setYear() {
  var el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ── Lang button event listeners ───────────────────── */
function initLangSwitcher() {
  document.querySelectorAll('.lang-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      setLang(btn.getAttribute('data-lang'));
    });
  });
}

/* ── Init ──────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function() {
  var lang = getLang();
  applyTranslations(lang);
  updateLangButtons(lang);
  document.documentElement.lang = lang;
  setActiveNav();
  initReveal();
  initSkillBars();
  setYear();
  initLangSwitcher();
});
