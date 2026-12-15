# HTML & CSS Section Layout Patterns

## Centered Container & Section Spacing

```css
.container {
  width: min(100% - 2 * var(--gutter), var(--container-max));
  margin-inline: auto;
}

.section {
  padding-block: var(--section-py);
}
```

## Translucent Sticky Navbar

```css
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: color-mix(in srgb, var(--color-bg) 80%, transparent);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--color-border);
}

.nav-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  min-height: 4.5rem;
}
```

## Responsive Bento Feature Grid

```css
.bento-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 1.25rem;
}

.bento-card {
  grid-column: span 12;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: clamp(1.5rem, 3vw, 2.25rem);
}

@media (min-width: 768px) {
  .bento-card--wide { grid-column: span 7; }
  .bento-card--narrow { grid-column: span 5; }
  .bento-card--third { grid-column: span 4; }
}
```

## Pure-CSS Mobile Menu Disclosure (Zero-JS Option)

Use a native `<details class="mobile-menu">` inside `<header>` for mobile screens (`@media (max-width: 767px)`) when avoiding JavaScript, or pair a `<button aria-expanded="false" aria-controls="primary-nav">` with a tiny toggle script for animated drawers.
