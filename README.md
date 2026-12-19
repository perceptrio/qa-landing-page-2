# Zeroflake — Landing Page

Marketing landing page for [Zeroflake](https://zeroflake.io) — an AI QA engineer that lives inside your CI/CD pipeline. It reads Jira tickets, reviews PR diffs, and auto-generates Playwright E2E tests before anything hits main.

## Tech stack

- **React 18** + **Vite**
- **Tailwind CSS 3**
- Deployed as a static site

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
```

Output goes to `dist/`.

## Sections

1. **Nav** — Sticky with blur backdrop, mobile hamburger
2. **Hero** — Headline, Loom demo embed, aurora background
3. **Stats** — Key pain-point metrics
4. **Problem** — Pain cards for VP Eng / EM audience
5. **How It Works** — 4-step CI/CD pipeline walkthrough
6. **Features** — Bento grid (Jira-aware, self-healing, traceable)
7. **Integrations** — Supported tools (Jira, GitHub, GitLab, Playwright…)
8. **Testimonials** — Social proof
9. **Pricing** — Free / Pro / Scale with annual toggle
10. **CTA** — Email capture with waitlist
11. **Footer** — Status indicator, legal modals (Privacy, Terms, Cookies), social links
testing