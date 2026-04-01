# Project Brief — Nameera Nazz Portfolio

## Vision
A personal UX/product design portfolio for Nameera Nazz. Clean, typographically refined, and system-consistent across all pages.

## Pages

| File | Purpose |
|---|---|
| `index.html` | Root redirect to `shell.html` (so local static server `/` is not a directory listing) |
| `shell.html` | Homepage — nav, hero, case study cards, footer |
| `design-tokens.css` | Shared CSS tokens, layout, and components |
| `case-studies/ring.html` | Case study: Ring fintech design system |
| `case-studies/wayid.html` | Case study: Way.id insurance app redesign |
| `case-studies/bloom.html` | Case study: Bloom analytics onboarding |
| `Nameera_Nazz_Portfolio1.html` | Alternate/earlier portfolio version |
| `serve.sh` | Local static server (Python) — no auto-refresh |
| `serve-live.sh` | Local dev server with **live reload** on file changes (Node + npx) |

## Design Philosophy
- Understated, premium feel — let the work speak
- Consistent token usage across all pages; no one-off values
- Typography-forward: Fraunces for display, DM Sans for body
- Animations are subtle and purposeful (scroll-reveal, hover lifts)

## Constraints
- No build tooling for shipped assets — all files are standalone HTML with inline CSS/JS
- Optional dev-only: `serve-live.sh` uses `npx live-server` for auto-refresh while editing; production remains plain static files
- Shared tokens/components live in `design-tokens.css`; page-specific overrides remain in each page's `:root`
- No raw hex values anywhere in the codebase
