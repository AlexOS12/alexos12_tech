(function () {
  const data = window.SITE_DATA;
  let currentLang = 'ru';
  let toastTimer = null;

  function renderInterests() {
    const container = document.getElementById('interests-grid');
    if (!container) return;
    container.innerHTML = data.interests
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
      .map(
        (group) => `
        <article class="card">
          <h3>${group.category}</h3>
          <div class="tags">
            ${group.items.map((tech) => `<span class="tag">${tech}</span>`).join('')}
          </div>
        </article>`
      )
      .join('');
  }

  function renderProjects() {
    const container = document.getElementById('projects-grid');
    if (!container) return;
    container.innerHTML = data.projects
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
    container.innerHTML = data.education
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
    const dict = data.i18n[lang] || {};
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('.lang-option').forEach((opt) => {
      opt.classList.toggle('active', opt.getAttribute('data-lang') === lang);
    });
  }

  function initLangToggle() {
    const btn = document.getElementById('lang-toggle');
    if (!btn) return;
    btn.addEventListener('click', () => {
      currentLang = currentLang === 'ru' ? 'en' : 'ru';
      applyLanguage(currentLang);
      if (currentLang === 'en') {
        showToast('English version coming soon');
      }
    });
  }

  function init() {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    renderInterests();
    renderStack();
    renderProjects();
    renderEducation();
    initLangToggle();
  }

  document.addEventListener('DOMContentLoaded', init);
})();