// data.js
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
      'hero.moto': 'Только вперед',
      'hero.ctaProjects': 'Смотреть проекты',
      'about.title': 'Фокус и интересы',
      'stack.title': 'Технологический стек',
      'projects.title': 'Проекты',
      'education.title': 'Образование',
    },
    en: {
      'nav.about': 'About',
      'nav.stack': 'Stack',
      'nav.projects': 'Projects',
      'nav.education': 'Education',
      'hero.badge': 'alexos12.tech',
      'hero.title': 'Alexey Obukhov',
      'hero.subtitle':
        'Backend development, microservices architecture, systems design, and information security.',
      'hero.desc':
        'Designing modular systems focused on performance, predictability, and data protection.',
        'hero.moto': 'Forward only',
      'hero.ctaProjects': 'View projects',
      'about.title': 'Focus & Interests',
      'stack.title': 'Tech Stack',
      'projects.title': 'Projects',
      'education.title': 'Education',
    },
  },

  interests: {
    ru: [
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
    en: [
      {
        title: 'Backend & Microservices',
        description:
          'Designing APIs, inter-service communication, and containerized environments with a focus on resilience.',
      },
      {
        title: 'Information Security',
        description:
          'Authentication, access control, inter-container traffic filtering, and minimizing security overhead.',
      },
      {
        title: 'Systems Design & Optimization',
        description:
          'Modular architecture, bottleneck profiling, and maintainable code without unnecessary abstractions.',
      },
    ],
  },

  stack: [
    {
      category: { ru: 'Backend & Data', en: 'Backend & Data' },
      items: ['Python', 'FastAPI', 'Flask', 'Pydantic', 'SQL', 'MongoDB', 'PostgreSQL', 'MySQL'],
    },
    {
      category: { ru: 'Frontend', en: 'Frontend' },
      items: ['JavaScript', 'React', 'Vite', 'HTML5', 'CSS3'],
    },
    {
      category: { ru: 'Infrastructure & Cloud', en: 'Infrastructure & Cloud' },
      items: ['Docker', 'Docker Compose', 'Kubernetes (kind)', 'Nginx', 'Linux', 'Yandex Cloud'],
    },
    {
      category: { ru: 'Low-level & ML', en: 'Low-level & ML' },
      items: ['C++', 'C#', 'x86/x64 Assembly', 'TensorFlow', 'Manim'],
    },
  ],

  projects: {
    ru: [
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
    en: [
      {
        title: 'Hybrid Headless CMS',
        description:
          'A 6-container microservices web application (~14,000 lines of code) for corporate content management with JWT authentication, 2FA, and logging.',
        tags: ['Python', 'React', 'MongoDB', 'Docker', 'Nginx', 'JWT / 2FA'],
      },
      {
        title: 'Container Firewall',
        description:
          'Network security and inter-container filtering configuration on top of a six-container microservices architecture.',
        tags: ['Docker', 'Networking', 'InfoSec', 'Firewall'],
      },
      {
        title: 'Cloud Security Monitoring',
        description:
          'Academic project for collecting and analyzing security events using Yandex Cloud and OpenSearch.',
        tags: ['Yandex Cloud', 'OpenSearch', 'Security Monitoring'],
      },
    ],
  },

  education: {
    ru: [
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
    en: [
      {
        period: '2026 — present',
        title: 'Moscow Polytechnic University · MSc',
        subtitle: '10.04.01 Information Security (Information Security Management Systems)',
      },
      {
        period: '2022 — 2026',
        title: 'Moscow Polytechnic University · BSc with Honors',
        subtitle: '09.03.01 Computer Science & Engineering (Systems and Software Engineering)',
      },
    ],
  },
};