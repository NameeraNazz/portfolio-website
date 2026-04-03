# Active Context

_Updated: 2026-04-01_

## Current State
Portfolio refactor to a modular monolith is in place, and `shell.html` now has Alpine-powered routing/lightbox interactions with local-file safety fallbacks.

## Recently Completed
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
