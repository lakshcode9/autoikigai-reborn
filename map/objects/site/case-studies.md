---
type: object
cluster: site
universe: live
status: verified
verified: 2026-12-23, commit 9303453
title: Case studies
description: data shown under /work and on the home page
entity: src/lib/case-studies.ts
---

# Case studies

One array of case studies.

## Why this shape

One source for the list, the detail pages and the home section.

## Shape

- `CASE_STUDIES` (`src/lib/case-studies.ts:26`)
- Detail page looks up by `id` (`src/app/work/[slug]/page.tsx:24`)
- Home shows only the `Lead Gen` tag (`src/components/sections/CaseStudiesSection.tsx:9`)

## Connected to

- **joins:** [home page](home-page.md)
- **looks-like-but-is-not:** the markdown testimonials in `_archive/testimonials/`, which nothing reads

## If you change this

- **Hits:** `/work`, `/work/[slug]`, the home section. Renaming an `id` changes its URL.
- **Does not hit:** booking emails or guides.

## Surfaces

Visitors.

## See

- Source: `src/lib/case-studies.ts`
