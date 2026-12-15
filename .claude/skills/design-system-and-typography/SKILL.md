---
name: design-system-and-typography
description: >-
  Use this skill when starting a new HTML/CSS website or establishing its visual
  identity—color palette, typography pairing, fluid type scale, spacing tokens,
  and CSS custom properties—before building page sections.
---

# Design System & Typography (HTML & CSS)

Establish a cohesive, intentional visual foundation in CSS custom properties before writing section markup or component rules.

## Workflow

1. **Define the Visual Direction**:
   - Choose an aesthetic suited to the brand/topic (e.g., editorial minimalist, warm organic luxury, crisp SaaS dark-mode, bold brutalist, or glassmorphic studio).
   - Commit to **1 primary surface family** (light or dark), **1–2 neutral text tones**, and **1 primary accent** (+ optional subtle secondary tint).
2. **Select Typography & Fluid Scale**:
   - Pair a characterful display font (`--font-display`) with a highly readable body font (`--font-body`), or use an expressive single geometric/editorial family with clear weight contrast.
   - Define fluid sizes with `clamp()` so headings scale smoothly between mobile (`375px`) and desktop (`1440px`) without abrupt jumps.
3. **Author `css/tokens.css`**:
   - Define `:root` custom properties for colors, fonts, type scale, spacing, radii, shadows, borders, and transition curves.
   - Consult [tokens-checklist.md](./references/tokens-checklist.md) for the recommended token structure and contrast targets.
4. **Author `css/base.css`**:
   - Apply modern box-sizing reset (`box-sizing: border-box`), smooth scrolling (`scroll-behavior: smooth`), `body` typography defaults, accessible `:focus-visible` styles, and `img, svg { display: block; max-width: 100%; }`.
5. **Validate Tokens**:
   - Confirm every text-on-surface combination meets WCAG AA (`>= 4.5:1` body, `>= 3:1` headings/UI).
   - Confirm `index.html` loads `tokens.css` before `base.css` and component stylesheets.
