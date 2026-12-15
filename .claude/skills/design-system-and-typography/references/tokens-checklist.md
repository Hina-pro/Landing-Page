# CSS Design Tokens Reference

Use this structure in `css/tokens.css` as a starting blueprint and customize values to match the brand mood:

```css
:root {
  /* Surfaces (60%) */
  --color-bg: #0b0d12;
  --color-surface: #121620;
  --color-surface-elevated: #1a2030;

  /* Text & Borders (30%) */
  --color-text: #f3f5f9;
  --color-text-muted: #9aa4b8;
  --color-border: rgba(255, 255, 255, 0.1);

  /* Brand Accent (10%) */
  --color-accent: #6ee7b7;
  --color-accent-hover: #34d399;
  --color-accent-text: #06281e;

  /* Typography */
  --font-display: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  --font-body: 'Inter', system-ui, -apple-system, sans-serif;

  /* Fluid Type Scale */
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: clamp(1rem, 0.96rem + 0.2vw, 1.125rem);
  --text-lg: clamp(1.125rem, 1.05rem + 0.4vw, 1.375rem);
  --text-xl: clamp(1.5rem, 1.3rem + 1vw, 2.25rem);
  --text-2xl: clamp(2.125rem, 1.6rem + 2.6vw, 4rem);
  --text-hero: clamp(2.5rem, 1.8rem + 3.5vw, 5rem);

  /* Spacing & Layout */
  --container-max: 1200px;
  --gutter: clamp(1rem, 4vw, 2.5rem);
  --section-py: clamp(4rem, 8vw, 7.5rem);

  /* Radii & Elevation */
  --radius-sm: 0.5rem;
  --radius-md: 1rem;
  --radius-lg: 1.5rem;
  --radius-pill: 9999px;
  --shadow-soft: 0 12px 32px rgba(0, 0, 0, 0.28);
  --shadow-glow: 0 0 40px rgba(110, 231, 183, 0.16);

  /* Motion */
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --duration-fast: 180ms;
  --duration-base: 320ms;
}
```

## Contrast & Readability Checklist

- **Body text**: `max-width: 65ch` on paragraphs for comfortable eye tracking.
- **Heading tracking**: `-0.02em` to `-0.03em` on `--text-2xl` and `--text-hero`; `line-height: 1.05`–`1.15`.
- **Muted text**: Never drop opacity so low that contrast falls below `4.5:1` against `--color-surface`.
- **Interactive targets**: Minimum `44px x 44px` hit area for buttons and navigation links on touch devices.
