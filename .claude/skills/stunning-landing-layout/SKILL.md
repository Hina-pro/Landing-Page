---
name: stunning-landing-layout
description: >-
  Use this skill when architecting HTML5 page structure, hero sections, bento/feature
  grids, sticky navigation, social proof, CTA bands, and responsive CSS Grid/Flexbox
  layouts for a landing page or multi-section website.
---

# Stunning Landing Layout (HTML & CSS)

Structure high-converting, visually balanced HTML5 sections with modern CSS Grid and Flexbox layouts that adapt cleanly across every screen width.

## Workflow

1. **Plan the Page Rhythm**:
   - Follow a deliberate narrative flow: Sticky/Translucent Header → Hero (above-the-fold clarity + focal visual) → Trust/Social Proof Strip → Feature Showcase (Bento Grid or Alternating Spotlight) → Deep Value / Process / Pricing → Final CTA Banner → Structured Footer.
   - Alternate visual density between sections (spacious hero, tight logo bar, asymmetric bento grid, focused single-column CTA).
2. **Write Semantic HTML5 Landmarks**:
   - Wrap navigation in `<header>` + `<nav aria-label="Primary">`, page content in `<main>`, major bands in `<section aria-labelledby="...">`, self-contained cards in `<article>`, and bottom links in `<footer>`.
   - Use a single `<h1>` in the hero and clean `<h2>`/`<h3>` hierarchy below.
3. **Build Responsive CSS Layouts**:
   - Use a shared `.container` (`width: min(100% - 2 * var(--gutter), var(--container-max)); margin-inline: auto;`).
   - Use CSS Grid `repeat(auto-fit, minmax(min(100%, 280px), 1fr))` or asymmetric named grid areas for bento grids—never hardcode fixed pixel widths that overflow mobile screens.
   - Consult [section-patterns.md](./references/section-patterns.md) for reusable HTML/CSS patterns (glass header, split hero, bento grid, and mobile nav).
4. **Prevent Overflow & Cramping**:
   - Verify no element exceeds `100vw` at `375px` width.
   - Ensure sticky headers use `backdrop-filter: blur(12px)` with a semi-opaque background and sufficient `z-index` so scrolling text stays legible.
