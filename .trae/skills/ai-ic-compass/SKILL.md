---
name: ai-ic-compass
description: Maintain the AI/IC Compass Vue study site. Use when editing module content, routes, discipline switching, styles, or rebuilding the offline bundle. Do not use for unrelated Vue projects.
---

# AI / IC Compass Maintainer

This repository is a pure frontend Vue 3 + Vite site with two mirrored disciplines. Read `docs/项目说明.md` for the full architecture, data model, and build pipeline before larger changes.

## Repo map

- `src/router/index.js` — AI routes at root, IC routes under `/ic`; shared slugs are the switch contract.
- `src/components/AppHeader.vue` — `aiNavs` / `icNavs`, brand, mobile panel.
- `src/components/AppFooter.vue` — discipline-aware links and copy.
- `src/components/DisciplineSwitch.vue` — derives discipline from `route.path.startsWith('/ic')`.
- `src/data/*.js` — 9 AI content modules consumed by dedicated views.
- `src/data/ic/*.js` — 9 IC modules aggregated by `src/data/ic/index.js`; slug aliases are `algorithms → methods`, `frameworks → tools`, `hardware → flow`.
- `src/views/ic/IcModuleView.vue` — generic renderer; supports `cards`, `table`, `steps`, `flow`, `list`, `code`, `note`.
- `src/views/ic/IcHomeView.vue` — IC landing page driven by `icEntries`.
- `scripts/build-local.mjs` — post-processes IIFE output into `dist/` and inlines `release/index.html`.

## Commands

Run in the repo root:

```bash
npm install          # first time only
npm run dev          # http://localhost:5173
npm run build        # offline dist/ + release/index.html
npm run build:web    # standard ES module build into dist/ (overwrites)
```

`dist/` and `release/` are generated. Never hand-edit them; rebuild instead.

## Invariants

- Keep AI paths unchanged (`/`, `/curriculum`, `/algorithms`, …) and IC paths prefixed with `/ic`.
- Keep IC slugs identical to AI slugs; the discipline switch computes the counterpart path from the slug.
- Do not introduce a store, localStorage, backend, CDN, remote fonts, or remote images.
- Content belongs in `src/data/`, not in view components.
- `CodeBlock` highlights only `lang === 'python'`; other languages must stay escaped plain text.
- IC flow cards must keep `.ic-flow-step::after { display: none }` to suppress the global arrow.
- Nav links rely on `white-space: nowrap; flex-shrink: 0`; the collapse breakpoint is 1180px. Re-check header width when adding nav items.

## Workflows

### Edit or add an IC module

1. Add or edit a file in `src/data/ic/` using the module shape `{ eyebrow, title, desc, stats, sections }`.
2. Register it in `src/data/ic/index.js` under the slug that matches the AI module.
3. Add a nav entry in `icNavs` (and a card in `icEntries` if it belongs on the landing page).
4. Reuse `IcModuleView.vue`; create a new view only if the layout truly cannot be expressed with existing section types.

### Edit an AI module

Modify the matching file in `src/data/` and the dedicated view in `src/views/` only when the layout changes.

### Change navigation or switching

Update both `aiNavs` and `icNavs` so the two disciplines stay parallel. Keep `DisciplineSwitch` path math intact: `/ic/frameworks` ↔ `/frameworks`, `/ic` ↔ `/`.

### Adjust theme or styles

Use CSS variables in `src/styles/main.css`. IC overrides live in `.ic-theme` (teal and amber); the IC brand icon uses `.brand-mark.ic-mark`.

## Verification

After code or content changes:

1. `npm run build` completes without errors.
2. Open `dist/index.html` directly and confirm the home page renders.
3. Toggle both directions and confirm the current module is preserved.
4. Check 1440px width: 10 nav items on one line, switch visible, no horizontal scroll.
5. Check narrow widths: navigation collapses and the switch appears at the top of the panel.
6. Confirm the browser console is clean and no route 404s.

Report the modified files, build result, and verification outcome.
