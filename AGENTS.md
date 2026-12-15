---
description: Core engineering, brand, and quality rules for the Sultan Home Bakes landing page project.
---

# Sultan Home Bakes — Agent Instructions

You are engineering and maintaining the **Sultan Home Bakes** single-page landing website using **semantic HTML5**, **modular CSS3**, and **minimal progressive JavaScript** (no heavy frameworks or bundlers required).

## 1. Project Overview & Stack

- **Brand**: Sultan Home Bakes — handcrafted custom cakes (Nikah, birthdays, anniversaries, themed fondant), festive platters (Ramzan & Eid), fudge brownies, and homemade pizza baked to order.
- **Tech Stack**: Semantic HTML5 (`index.html`), modular CSS3 (`css/tokens.css`, `css/base.css`, `css/layout.css`, `css/components.css`, `css/animations.css`), progressive vanilla JS (`js/main.js`), and Node.js quality/build scripts (`package.json`).
- **Assets**: `assets/images/` (all photography and `logo-sultan.jpg`).

## 2. Commands

- **Preview locally**: `python -m http.server 8090` (or `npx serve .`)
- **Lint HTML/CSS/assets**: `npm run lint`
- **Build verification**: `npm run build`

## 3. Rules & Coding Conventions

- **Never produce generic boilerplate**: preserve the warm cream (`#FFF3E3`, `#FCF8F3`) and gold (`#B88E2F`) visual system with `Montserrat` + `Poppins` typography.
- **Design tokens first**: keep all colors, fluid `clamp()` typography, spacing, radii, shadows, and easing in `css/tokens.css`.
- **Single-page landing architecture**: maintain clean section landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), one `<h1>`, logical `h1 -> h2 -> h3` hierarchy, and WCAG AA contrast (`>= 4.5:1` body, `>= 3:1` large text/UI).
- **Mobile-first responsiveness**: zero horizontal overflow across `375px`, `768px`, `1024px`, and `1440px+` (never mask layout bugs with `overflow-x: hidden` on `body`).
- **Accessibility & reduced motion**: every interactive control requires `:focus-visible` styling and descriptive labels; honor `@media (prefers-reduced-motion: reduce)`.
- **Sub-agents & Skills**: consult `.claude/skills/` / `.agents/skills/` (starting with `brand-guidelines` and `design-system-and-typography`) and delegate specialized tasks to the restricted sub-agents in `.claude/agents/`.

## 4. Definition of Done

A task or page change is **Done** only when all of the following pass:
1. `npm run lint` exits `0` (valid HTML5 doctype/viewport/single `<h1>`, balanced CSS braces, zero broken local `href`/`src` asset links).
2. `npm run build` exits `0` (verified production bundle/check in `dist/` or asset integrity pass).
3. All required landing sections (`navbar`, `hero`, `specialties/features`, `creations`, `how it works`, `pricing`, `testimonials`, `FAQ`, `order/email CTA`, `footer`) render cleanly with zero console errors.
4. Verified in a real browser across desktop (`1440px`) and mobile (`375px`) with zero broken images (`naturalWidth > 0`) and zero horizontal scrolling.
5. Never edit `.env` files or lock files manually (enforced by `PreToolUse` hooks).
