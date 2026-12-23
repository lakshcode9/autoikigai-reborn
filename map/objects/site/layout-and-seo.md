---
type: object
cluster: site
universe: live
status: verified
verified: 2026-12-23, commit 9303453
title: Layout and SEO
description: frame, metadata, tracking, sitemap, robots
entity: src/app/layout.tsx
---

# Layout and SEO

The shared frame of every page and what search engines read.

## Why this shape

Next.js builds metadata, sitemap and robots from these files.

## Shape

- Title and description (`src/app/layout.tsx:29`)
- Structured data (`src/app/layout.tsx:107`, `:130`)
- Leadsy tracking tag (`src/app/layout.tsx:168`)
- `src/app/sitemap.ts`, `src/app/robots.ts`, `public/llms.txt`
- `www` redirect in `next.config.ts`

## Connected to

- **owns:** navbar, footer, banner, smooth scrolling

## If you change this

- **Hits:** every page. A new public page also needs a sitemap entry.
- **Does not hit:** booking behaviour.

## Surfaces

Visitors, search engines, AI crawlers, Leadsy.

## See

- Source: `src/app/layout.tsx`
