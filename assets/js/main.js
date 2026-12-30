// main.js
(function () {
  const data = window.SITE_DATA;
  let currentLang = 'ru';
  let toastTimer = null;

  function pickLang(obj) {
    if (!obj) return [];
    if (Array.isArray(obj)) return obj;
    return obj[currentLang] || obj.ru || [];
  }

  function renderInterests() {
    const container = document.getElementById('interests-grid');
    if (!container) return;
    const items = pickLang(data.interests);
    container.innerHTML = items
      .map(
        (item) => `
        <article class="card">
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </article>`
      )
      .join('');
  }

  function renderStack() {
    const container = document.getElementById('stack-grid');
    if (!container) return;
    container.innerHTML = data.stack
      .map((group) => {
        const category =
          typeof group.category === 'string'
            ? group.category
            : group.category[currentLang] || group.category.ru;
        return `
        <article class="card">
          <h3>${category}</h3>
          <div class="tags">
            ${group.items.map((tech) => `<span class="tag">${tech}</span>`).join('')}
          </div>
        </article>`;
      })
      .join('');
  }

  function renderProjects() {
    const container = document.getElementById('projects-grid');
    if (!container) return;
    const items = pickLang(data.projects);
    container.innerHTML = items
      .map(
        (project) => `
        <article class="card">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="tags">
            ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}
          </div>
        </article>`
      )
      .join('');
  }

  function renderEducation() {
    const container = document.getElementById('education-list');
    if (!container) return;
    const items = pickLang(data.education);
    container.innerHTML = items
      .map(
        (edu) => `
        <article class="timeline-item">
          <div class="timeline-period">${edu.period}</div>
          <h3>${edu.title}</h3>
          <p class="text-muted">${edu.subtitle}</p>
        </article>`
      )
      .join('');
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    const dict = data.i18n[lang] || data.i18n.ru || {};
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('.lang-option').forEach((opt) => {
      opt.classList.toggle('active', opt.getAttribute('data-lang') === lang);
    });

    renderInterests();
    renderStack();
    renderProjects();
    renderEducation();
  }

  function initLangToggle() {
    const btn = document.getElementById('lang-toggle');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const nextLang = currentLang === 'ru' ? 'en' : 'ru';
      applyLanguage(nextLang);
      showToast(nextLang === 'en' ? 'Switched to English' : 'Переключено на русский');
    });
  }

  function init() {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    applyLanguage(currentLang);
    initLangToggle();
  }

  document.addEventListener('DOMContentLoaded', init);
})();