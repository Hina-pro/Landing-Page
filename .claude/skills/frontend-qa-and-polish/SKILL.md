---
name: frontend-qa-and-polish
description: >-
  Use this skill after building or editing HTML and CSS pages to run visual,
  responsive, accessibility, and asset-integrity checks in a browser before
  delivering the website.
---

# Frontend QA & Polish (HTML & CSS)

Verify that the finished HTML/CSS website looks sharp, loads every asset cleanly, and works smoothly across screen sizes and keyboard navigation.

## Checklist

1. **Serve & Preview Locally**:
   - Serve the workspace over HTTP (e.g., `python -m http.server 8080` or `npx serve`) rather than `file://` so relative asset paths, fonts, and CSS behave accurately.
   - Open the live site in a real browser (using the `browser` subagent when available).
2. **Responsive Viewport Sweep**:
   - Inspect at **Desktop (`1440x900`)**, **Tablet (`768x1024`)**, and **Mobile (`375x812`)**.
   - Check `document.documentElement.scrollWidth <= window.innerWidth` at every breakpoint to confirm zero unintended horizontal overflow.
   - Verify the mobile navigation toggle opens, closes, and remains readable.
3. **Visual & Asset Audit**:
   - Confirm zero console errors and zero `404` responses for stylesheets, fonts, scripts, or images.
   - Confirm every `<img>` renders (`complete && naturalWidth > 0`) with clean `object-fit: cover` framing and no stretched aspect ratios.
   - Confirm Google Fonts or custom fonts actually loaded (not silently falling back to Arial/Times New Roman).
4. **Accessibility & Keyboard Pass**:
   - Tab through the entire page from top to bottom: verify logical focus order and clearly visible `:focus-visible` outlines on every link and button.
   - Verify single `<h1>`, sequential headings (`h1` → `h2` → `h3`), and WCAG AA text contrast over background gradients or images.
5. **Fix Root Causes**:
   - Fix any overlap, clipping, overflow, or contrast defects directly in the relevant CSS/HTML rules—never mask layout bugs with `overflow: hidden` on `body`.
   - Re-verify the updated viewport after fixing.
