window.SITE_DATA = {
  i18n: {
    ru: {
      'nav.about': 'О себе',
      'nav.stack': 'Стек',
      'nav.projects': 'Проекты',
      'nav.education': 'Образование',
      'hero.badge': 'alexos12.tech',
      'hero.title': 'Алексей Обухов',
      'hero.subtitle':
        'Бэкенд-разработка, микросервисная архитектура, системный дизайн и информационная безопасность.',
      'hero.desc':
        'Проектирую модульные системы с акцентом на производительность, предсказуемость и защиту данных.',
      'hero.ctaProjects': 'Смотреть проекты',
      'about.title': 'Фокус и интересы',
      'stack.title': 'Технологический стек',
      'projects.title': 'Проекты',
      'education.title': 'Образование',
    },
    en: {
      // Заготовка под будущий перевод
      'nav.about': 'About',
      'nav.stack': 'Stack',
      'nav.projects': 'Projects',
      'nav.education': 'Education',
    },
  },

  interests: [
    {
      title: 'Бэкенд и микросервисы',
      description:
        'Проектирование API, межсервисного взаимодействия и контейнеризированных сред с упором на отказоустойчивость.',
    },
    {
      title: 'Информационная безопасность',
      description:
        'Аутентификация, разграничение доступа, фильтрация трафика между контейнерами и снижение накладных расходов защиты.',
    },
    {
      title: 'Системный дизайн и оптимизация',
      description:
        'Модульная архитектура, профилирование узких мест и понятный код без лишних абстракций.',
    },
  ],

  stack: [
    {
      category: 'Backend & Data',
      items: ['Python', 'FastAPI', 'Flask', 'Pydantic', 'SQL', 'MongoDB', 'YDB'],
    },
    {
      category: 'Frontend',
      items: ['JavaScript', 'React', 'Vite', 'HTML5', 'CSS3'],
    },
    {
      category: 'Infrastructure & Cloud',
      items: ['Docker', 'Docker Compose', 'Kubernetes (kind)', 'Nginx', 'Linux', 'Yandex Cloud'],
    },
    {
      category: 'Low-level & ML',
      items: ['C++', 'C#', 'x86/x64 Assembly', 'TensorFlow', 'Manim'],
    },
  ],

  projects: [
    {
      title: 'Hybrid Headless CMS',
      description:
        'Микросервисное веб-приложение из 6 контейнеров (~14 000 строк кода) для управления контентом корпоративного сайта. Реализованы JWT-аутентификация, 2FA и логирование.',
      tags: ['Python', 'React', 'MongoDB', 'Docker', 'Nginx', 'JWT / 2FA'],
    },
    {
      title: 'Контейнерный фаервол',
      description:
        'Конфигурация сетевой безопасности и межконтейнерной фильтрации поверх шестиконтейнерной микросервисной архитектуры.',
      tags: ['Docker', 'Networking', 'InfoSec', 'Firewall'],
    },
    {
      title: 'Мониторинг ИБ в облаке',
      description:
        'Учебный проект по сбору и анализу событий безопасности с использованием Yandex Cloud и OpenSearch.',
      tags: ['Yandex Cloud', 'OpenSearch', 'Security Monitoring'],
    },
  ],

  education: [
    {
      period: '2026 — настоящее время',
      title: 'МосПолитех · Магистратура',
      subtitle: '10.04.01 «Информационная безопасность» (Системы управления информационной безопасностью)',
    },
    {
      period: '2022 — 2026',
      title: 'МосПолитех · Бакалавриат (диплом с отличием)',
      subtitle: '09.03.01 «Информатика и вычислительная техника» (Системная и программная инженерия)',
    },
  ],
};