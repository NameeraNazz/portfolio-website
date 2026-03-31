# Project Brief — Nameera Nazz Portfolio

## Vision
A personal UX/product design portfolio for Nameera Nazz. Clean, typographically refined, and system-consistent across all pages.

## Pages

| File | Purpose |
|---|---|
| `shell.html` | Homepage — nav, hero, case study cards, footer |
| `design-tokens.css` | Shared CSS tokens, layout, and components |
| `case-studies/ring.html` | Case study: Ring fintech design system |
| `case-studies/wayid.html` | Case study: Way.id insurance app redesign |
| `case-studies/bloom.html` | Case study: Bloom analytics onboarding |
| `Nameera_Nazz_Portfolio1.html` | Alternate/earlier portfolio version |

## Design Philosophy
- Understated, premium feel — let the work speak
- Consistent token usage across all pages; no one-off values
- Typography-forward: Fraunces for display, DM Sans for body
- Animations are subtle and purposeful (scroll-reveal, hover lifts)

## Constraints
- No build tooling — all files are standalone HTML with inline CSS/JS
- Shared tokens/components live in `design-tokens.css`; page-specific overrides remain in each page's `:root`
- No raw hex values anywhere in the codebase
