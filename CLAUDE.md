# CLAUDE.md — Portfolio Master Index

## Session Start Protocol

**Before doing anything else, always read these files in order:**

1. `.claude/memory/projectbrief.md` — project vision, pages, constraints
2. `.claude/memory/design-tokens.md` — all color, type, spacing, animation, and component tokens
3. `.claude/memory/activeContext.md` — current work, open tasks, recent decisions

Do not write any code until all three files have been read.

---

## Files


| File                      | Purpose                                        |
| ------------------------- | ---------------------------------------------- |
| `shell.html`              | Homepage — nav, hero, case study cards, footer |
| `design-tokens.css`       | Shared CSS tokens, layout, and components      |
| `case-studies/ring.html`  | Case study: Ring fintech design system         |
| `case-studies/wayid.html` | Case study: Way.id insurance app redesign      |
| `case-studies/bloom.html` | Case study: Bloom analytics onboarding         |
| `serve.sh`                | Local static server (Python)                   |
| `serve-live.sh`           | Dev server with live reload (Node + npx)       |


---

## Core Rules

1. **Never use raw hex values** — always reference a CSS token variable.
2. **Never substitute fonts** — use only `Fraunces` (display) and `DM Sans` (body).
3. **Match component states exactly** as defined in `design-tokens.md`.
4. New case study cards must follow the gradient pattern: dark `--ink` base → brand accent.
5. New tags must use an existing tag class or follow the `background: var(--token-bg); color: var(--token)` pattern.
6. No build tooling — use standalone HTML/CSS/JS files.

---

## Task Completion Protocol

**When finishing any task, always:**

1. Update `.claude/memory/activeContext.md` with decisions made and current state.
2. If a structural or token decision was made, reflect it in `.claude/memory/design-tokens.md`.

---

## Memory Files Reference


| File                              | Contents                                                             |
| --------------------------------- | -------------------------------------------------------------------- |
| `.claude/memory/projectbrief.md`  | Vision, page inventory, design philosophy                            |
| `.claude/memory/design-tokens.md` | All tokens: color, type, spacing, animation, gradients, tags, states |
| `.claude/memory/activeContext.md` | Current work, open tasks, session decisions                          |


