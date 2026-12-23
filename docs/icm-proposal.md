# ICM proposal: turn this repo into a mapped workspace

Status: done on 2026-12-23. The dashboard and CRM were deleted instead of mapped, so there is no `objects/portal/`. Old paths below now live in `_archive/`.
Method: [icm-architect](https://github.com/RinDig/icm-architect), restructure mode, "System map" form. Inventory taken at commit e3266a1.

## What changes
App code stays where Next.js needs it. A small `map/` folder is added so an agent can find the right files and see what else a change touches.

```
AGENTS.md              routing only: where things live, where to go for a task
CLAUDE.md              one line: @AGENTS.md
map/
  AGENTS.md            map index
  CONTEXT.md           how to read it; live / leftover / ghost
  _meta/schema.md
  _templates/          object.md, process.md
  _tools/              index.py, links.py
  objects/site/        pages, copy (src/lib/content.ts), case studies, guides, SEO
  objects/booking/     calendar event, emails, manage token, config
  objects/portal/      login, dashboard, CRM, leads tables
  processes/           book a call; move or cancel; CRM login
  effects/CONTEXT.md   "if you change X, open these cards"
_archive/              superseded material
```

## Migration map

| Old path | New path | Why | What refers to it |
|---|---|---|---|
| `.planning/` | `_archive/planning-2026-03/` | Old business (client reactivation, SMS, five local niches) | Only itself, and mentions in `docs/PROGRESS.md` |
| `_legacy_html/` | `_archive/legacy-html/` | Old static site | Text mentions only |
| `src/testimonials/` | `_archive/testimonials/` | Same contents as `_legacy_html/testimonials/`; keep one copy | No code references found |
| `demo/` | `_archive/demo/` | Static demo outside `public/`, so Next.js does not serve it; `/demo` is a separate page | Only itself |
| `build_output.txt`, `ts_errors.txt` | `_archive/logs/` | Old build logs | Text mentions only |

Parity is checked by file hash before an original is removed.

## Held, not moved
- `calling_temp2`: a submodule entry with no `.gitmodules`, so it checks out empty. Removing it is a delete, so it needs your yes. The live CRM is `public/crm/`.
- `docs/research/`: notes from the earlier redesign. Probably stale; left until you say.
- `tailwind.config.js`: no `@config` points at it, so Tailwind v4 likely ignores it. Not verified by a build.
- Files no other file imports: marked `ghost` in the map, not moved. `3hcreator-components.tsx`, `CaseStudies.tsx`, `sections/AboutSection.tsx`, `sections/WhatWeBuildSection.tsx`, `ui/` (Card, DataTable, Toast, animated-menu, clean-testimonial, fire-sphere, hover-deck-fx, material-design-3-ripple, text-block-animation), `lib/leads.ts`, `lib/supabase/client.ts`.

## Found on the way (outside this restructure)
- `src/app/api/aiki/route.ts` has no login check. Anyone who finds the URL can send prompts that are billed to the Perplexity key, if that key is set in production.
- `/api/insights` and the CRM prompts still describe the old reactivation business.

## To confirm before moving
1. Does anything outside this repo (Vercel settings, scripts, other repos, agent routines) point at the paths in the table?
2. Are the dashboard and CRM still in use? If not, `objects/portal/` is marked `leftover`.

## Order of work
1. Catalog: `AGENTS.md`, `map/` skeleton, stub cards. Stop for a check.
2. Cards for site, booking and portal, with `path:line` citations. Stop for a check.
3. Processes and change-impact index.
4. Archive moves from the table, then `links.py` and a production build.
