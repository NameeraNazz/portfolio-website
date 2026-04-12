# Active Context

_Updated: 2026-04-12_

## Current State
Portfolio refactor to a modular monolith is in place, and `shell.html` now has Alpine-powered routing/lightbox interactions with local-file safety fallbacks. `ring.html` now features a sticky-image parallax section with scroll-over content.

The “Ring old app” screenshot uses `.ds-image-section--contained`: image sits in the shared `.container` (max-width aligned with the case study), with intrinsic dimensions on `<img>` for layout stability, plus token-based border and shadow.

**Shell routing:** `loadRoute` injects `document.body.innerHTML` only — case study `<head>` CSS is ignored in `shell.html`. **All case studies must duplicate page-specific `<style>` as the first child of `<body>`** so styles survive shell injection. Shared styles live in `design-tokens.css` (v=4 cache bust).

## Recently Completed
- **Fixed all case study styles lost in shell routing** — bloom, ring, and wayid all had page-specific CSS only in `<head>`, stripped by the shell's `DOMParser().body.innerHTML` extraction. Added duplicate `<style>` blocks as first child of `<body>` for all three case studies.
- **Fixed hero-inner padding conflict** — `.hero-inner { padding: 6rem 0 }` shorthand was overriding `.container`'s horizontal padding, causing text to touch screen edges on mobile. Changed to `padding-top`/`padding-bottom` longhand.
- **Persona cards responsive on mobile** — `.persona-grid` now uses `overflow-x: auto` + scroll snap on mobile (≤560px), cards at 80% width with horizontal swipe. Desktop shows all 3 in a row.
- **Removed duplicate footer CTAs** — ring.html, wayid.html, and bloom.html all had per-page footer CTAs that duplicated the shell's global footer.
- **Fixed index.html "Open portfolio" flash** — replaced meta-refresh redirect with synchronous JS `window.location.replace()` in `<head>` + empty body.
- **Fixed homepage flash on case study direct links** — `shell.html` `init()` was unconditionally rendering the homepage template before checking the hash route. Reordered to check hash first: when URL targets a case study, `contentHtml` starts empty and the fetch fires immediately — no portfolio flash.
- **perf/image-optimisation branch merged** — All case study images converted from PNG to WebP (81–95% size reduction). All `<img>` tags wrapped in `<picture>` with WebP `<source>` + PNG fallback. Above-fold images use `loading=”eager” fetchpriority=”high”`; all others use `loading=”lazy” decoding=”async”`. `vercel.json` added with 1-year immutable cache headers for `/images/*`. Total image payload reduced from ~12 MB to ~1.6 MB across all case studies.
- **Way.id & Bloom images added** (via 11th-April merge) — `images/Way.id/` (3 PNGs) and `images/Bloom/` (1 PNG) pulled into local main; all referenced in `wayid.html` and `bloom.html`.
- **ring.html: sticky image + scroll-over sections** — Added `images/ring/designSystem.png` as a sticky full-viewport background image between the Approach timeline and the rest of the case study. Two new sections ("Building the Design System" and "Critical Thinking") scroll over the image on the z-axis with solid backgrounds, rounded top corners, and box-shadow. Phase 4 content was extracted from the original Approach timeline into its own ds-over section. Card lift hover effects added to `.build-step` and `.decision-item` elements.
- Added `.claude/launch.json` for Python static server preview integration
- Added `serve-live.sh` — `npx live-server` watches project files and reloads the browser on HTML/CSS/image (etc.) changes; same `PORT` / `BIND` env vars as `serve.sh`; requires Node.js; `./serve.sh` remains zero-deps fallback
- `design-tokens.css`: `.hero h1 em` accent + `em:not(.hero-accent-plain)` italic; `em.hero-accent-plain` roman; `#content .hero…` for shell injection; `shell.html` links `design-tokens.css?v=3` to bust cache; `ring.html` includes matching `<style>` in body so injected fragments still get rules if CSS is cached
- `shell.html` case study `fetch()`: added `{ cache: 'no-store' }` so edits to `case-studies/*.html` show after refresh instead of a stale cached response
- `case-studies/ring.html` hero headline: removed `<em>` around “Ring” so the word renders in normal (non-italic) type
- Added root `index.html` — redirects to `shell.html` so `http://localhost:PORT/` is not a directory listing under Python’s static server
- Added `serve.sh` — frees the chosen port (default `8000`) then runs `python3 -m http.server --bind 127.0.0.1` from the project root; `PORT=3000` / `BIND=0.0.0.0` for overrides
- Created `design-tokens.css` with shared tokens, layout, components, animations, and responsive rules
- Created `shell.html` as the new homepage shell with nav, content area, and footer
- Created `case-studies/ring.html`, `case-studies/wayid.html`, and `case-studies/bloom.html`
- Updated `CLAUDE.md` and `.claude/memory/projectbrief.md` to reflect the new file structure
- Added Alpine.js CDN to `shell.html` and implemented fetch-based routing into `#content`
- Added Alpine lightbox popup (`x-show`, `x-on:click`) with token-based styling for actual image elements
- Fixed routing bug where card clicks opened popup instead of loading case study content
- Added `file://` protocol fallback to full-page navigation when `fetch()` cannot be used
- Restricted hash-based routing to `case-studies/*` only so `#home`/`#work` anchors continue to work

## Open Questions / Next Tasks
- Verify full in-page routing behavior on `http://localhost:8000/shell.html`
- Decide whether to add explicit clickable `<img>` assets in case studies for lightbox usage
- **[TODO] Fix Vercel entry point** — `index.html` currently has a `meta` refresh redirect to `shell.html`; on first load the browser briefly flashes an "Open portfolio" fallback link before redirecting. Fix: rename `shell.html` → `index.html` (Vercel serves `index.html` directly, no redirect needed). Low priority — cosmetic only.
- **[TODO] Further image perf** — WebP conversion reduced payload ~87% but a few images still take a few seconds on first load (no CDN edge caching for new visitors). Options: Vercel Image Optimization (`next/image` or `@vercel/og`), further WebP quality reduction (try q=70), or lazy-load remaining above-fold images only after LCP.

## Decisions Made This Session
- Case study files are full standalone HTML documents that import shared CSS from `design-tokens.css`
- Shared component styles are centralized in `design-tokens.css`; fragments keep minimal page-specific overrides
- New case study links and back buttons route through `shell.html`
- Line-count verification complete: `ring.html` 212, `wayid.html` 234, `bloom.html` 178, `shell.html` 195
- Router approach uses hash routes + `fetch()` + body parsing to avoid full page reloads
- For local `file://` usage, router falls back to standard page navigation (browser security blocks local `fetch()`)
- Lightbox should not intercept case-study card navigation; it is reserved for image clicks
- No new base design tokens were introduced; popup styling reuses existing tokens (`--white`, `--border`, `--muted`, `--ease-out`, section/card radius/shadow patterns)
- Aligned shared `.container` max-width in `design-tokens.css` to `1060px` to match token spec and prevent expanded case-study layout in Alpine routing
- Added Alpine-shell-specific positioning for case-study `.back-btn` via `#content .back-btn` so "All Work" sits below the fixed shell header
- Fixed top-nav `#home`/`#work` routing in `shell.html` by handling those hashes explicitly and restoring homepage content before smooth-scrolling to target sections
- Archived legacy standalone HTML files into `backup/old-html/` to keep root focused on active modular portfolio files (`shell.html` + `case-studies/*`)
