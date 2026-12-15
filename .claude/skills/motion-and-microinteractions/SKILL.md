---
name: motion-and-microinteractions
description: >-
  Use this skill when adding CSS hover states, button/card micro-interactions,
  layered ambient gradients, or scroll-reveal animations to an HTML and CSS website
  while preserving performance and reduced-motion accessibility.
---

# Motion & Micro-Interactions (CSS)

Add tactile polish and depth using GPU-composited CSS properties without jitter, layout shifts, or motion sickness.

## Guidelines

1. **Animate Only Compositor Properties**:
   - Prefer `transform`, `opacity`, and subtle `filter`/`box-shadow` transitions.
   - Never animate `width`, `height`, `top`, `left`, or `margin`—they trigger expensive layout reflows.
2. **Craft Tactile Interactive States**:
   - Give primary buttons a subtle lift (`transform: translateY(-2px)`), brightness/accent shift, and soft glow on `:hover`, plus a crisp press state (`transform: translateY(0) scale(0.98)`) on `:active`.
   - Give feature cards a clean border-color highlight and gentle elevation shift on hover.
3. **Subtle Atmospheric Depth**:
   - Use soft `radial-gradient` mesh accents (`pointer-events: none; position: absolute;`) behind hero focal elements rather than heavy looping animations.
   - For marquee or shimmer effects, keep speed calm and contrast restrained.
4. **Progressive Scroll Reveals**:
   - If using scroll-triggered reveals, default elements to visible if JS is disabled, or use CSS `animation-timeline: view()` only with a graceful fallback.
   - Stagger sibling cards in small increments (`60ms`–`90ms`) capped under `400ms` total delay so content never feels sluggish.
5. **Mandatory Reduced-Motion Support**:
   - Include a global guard at the end of `animations.css` (or `styles.css`):
     ```css
     @media (prefers-reduced-motion: reduce) {
       *, *::before, *::after {
         animation-duration: 0.01ms !important;
         animation-iteration-count: 1 !important;
         transition-duration: 0.01ms !important;
         scroll-behavior: auto !important;
       }
     }
     ```
6. **Verify Performance**:
   - Test hover, focus, and scroll states in a live browser and confirm zero layout shift or frame drops.
