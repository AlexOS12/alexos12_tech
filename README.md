# alexos12.tech

Personal engineering portfolio hosted on GitHub Pages with client-side `RU / EN` localization.

## Overview

- **Domain:** `alexos12.tech` (custom domain + `CNAME` on GitHub Pages)
- **Localization:** runtime switching between Russian and English (`data.js` + `main.js`)[cite: 1, 2]
- **Sections:** Focus & Interests, Tech Stack, Projects, Education[cite: 1, 2]

## Structure

- `data.js` — UI dictionaries (`i18n`), focus areas, stack groups, projects, and education records[cite: 1, 2]
- `main.js` — DOM rendering, language toggle state, and toast notifications[cite: 2]
- `CNAME` — custom domain binding for GitHub Pages

## Featured Items

- **Hybrid Headless CMS** — 6-container microservices web app (~14,000 LOC) with JWT, 2FA, and logging[cite: 1]
- **Container Firewall** — network security and inter-container filtering configuration[cite: 1]
- **Cloud Security Monitoring** — security event collection and analysis with Yandex Cloud and OpenSearch[cite: 1]

## Local Check

Open `index.html` via any static server (or VS Code Live Server) and verify:

1. `RU / EN` toggle updates navigation, headings, cards, and slogan without console errors[cite: 1, 2].
2. `CNAME` stays untouched before pushing to the publication branch.