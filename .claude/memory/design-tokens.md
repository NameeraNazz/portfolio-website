# Design Tokens — Portfolio Design System

## Color Tokens

```css
--ink: #1a1a2e          /* Primary headings */
--body: #3a3a52         /* Body text */
--muted: #6b6b80        /* Secondary text */
--subtle: #9e9eb0       /* Tertiary / labels */
--border: #e2e2ea       /* Dividers, card borders */
--surface: #f7f7fb      /* Section backgrounds */
--white: #ffffff

--accent: #2e5bff       /* Primary CTA, links, highlights */
--accent-light: #e8edff /* Fintech tag background */
--accent-dark: #1a3fd4  /* Accent hover state */

--success: #12b886      /* Design System tag text */
--success-bg: #e6fcf5   /* Design System tag background */

--warm: #ff6b35         /* Redesign tag text */
--warm-bg: #fff4ef      /* Redesign tag background */

--purple: #7048e8       /* InsurTech / SaaS tag text */
--purple-bg: #f3f0ff    /* InsurTech / SaaS tag background */
```

---

## Typography

- **Headings / Display**: `'Fraunces'` serif (Google Fonts)
- **Body**: `'DM Sans'` sans-serif (Google Fonts)
- Base font size: `17px`, line-height: `1.7`
- Font smoothing: `-webkit-font-smoothing: antialiased`
- Never substitute fonts.
- Case study hero (`.hero h1 em`): accent highlight uses `color: var(--accent-glow)` with italic by default. Add class `hero-accent-plain` on `<em>` for the same accent color with `font-style: normal` (e.g. brand names).

---

## Spacing & Layout

| Token | Value |
|---|---|
| Container max-width | `1060px` |
| Container padding | `32px` (mobile: `20px`) |
| Section padding | `100px` vertical |
| Card border-radius | `16px` |
| Button border-radius | `8px` |
| Nav button border-radius | `7px` |

---

## Animations

- Easing: `cubic-bezier(0.16, 1, 0.3, 1)`
- Duration: `0.7s–0.8s`; stagger delay `0.12s`
- Keyframe: `fadeUp` — `translateY(24px) → 0`, `opacity 0 → 1`
- Scroll reveal: `.reveal` class, toggled to `.reveal.visible` by IntersectionObserver

---

## Case Card Gradients

Each card's `.case-visual-bg` uses a dark-to-brand gradient:

| Card | Brand | Gradient |
|---|---|---|
| Ring (1st) | Fintech / Blue | `linear-gradient(145deg, #1a1a2e 0%, #1e2a5e 40%, #2e5bff 100%)` |
| Way.id (2nd) | InsurTech / Blue-Purple | `linear-gradient(145deg, #1a1a2e 0%, #2d2d5e 40%, #3b5bdb 100%)` |
| Bloom (3rd) | SaaS / Purple | `linear-gradient(145deg, #1a1a2e 0%, #2a1a3e 40%, #7048e8 100%)` |

Pattern: always start from `--ink` (#1a1a2e), transition through a darkened mid-tone, end at the brand accent.

---

## Case Tag Classes

| Class | Background Token | Text Token | Use for |
|---|---|---|---|
| `.fintech` | `--accent-light` | `--accent` | Fintech products |
| `.system` | `--success-bg` | `--success` | Design systems |
| `.insurtech` | `--purple-bg` | `--purple` | Insurance tech |
| `.redesign` | `--warm-bg` | `--warm` | App redesigns |
| `.saas` | `--purple-bg` | `--purple` | SaaS products |
| `.product` | `--purple-bg` | `--purple` | Product/onboarding work |

New tags must follow the pattern: `background: var(--token-bg); color: var(--token)`.

---

## Component States

| Component | State | CSS |
|---|---|---|
| Button | Default | `background: var(--accent); color: white` |
| Button | Hover | `background: var(--accent-dark); transform: translateY(-1px); box-shadow: 0 8px 24px rgba(46,91,255,0.2)` |
| Nav link | Hover | `color: var(--ink)`; underline animates to `width: 100%` |
| Card | Hover | `box-shadow: 0 24px 64px rgba(0,0,0,0.08); transform: translateY(-4px)` |
| Disabled | — | Not yet defined — do not invent |

---

## Alpine Interaction Patterns

- `shell.html` uses Alpine.js (`x-data`) as the interaction layer for:
  - hash-based in-page routing (`#case-studies/...`) with `fetch()` fragment loading into `#content`
  - lightbox visibility/state with `x-show` and `x-on:click`
- Lightbox visual style should stay token-based:
  - panel background: `var(--white)`
  - border: `1px solid var(--border)`
  - caption text: `var(--muted)`
  - overlay tint: dark ink-based transparency
- Lightbox transitions should follow the animation token guidance:
  - easing: `cubic-bezier(0.16, 1, 0.3, 1)`
  - duration: around `0.7s`
