---
type: object
cluster: site
universe: live
status: verified
verified: 2026-12-23, commit 9303453
title: Standalone pages
description: offer, demo, careers, openclaw, reactivation
entity: src/app
---

# Standalone pages

Pages that are not built from the home sections.

## Why this shape

Each has its own route folder.

## Shape

- `src/app/offer/page.tsx`, `src/app/demo/page.tsx`, `src/app/openclaw-security/page.tsx`
- `/careers` renders `src/components/careers/CareersPage.tsx`, linking to a separate portal (`src/components/careers/CareersPage.tsx:24`)
- `/reactivation` only redirects to `/` (`src/app/reactivation/page.tsx:4`)

## Connected to

- **joins:** [layout and SEO](layout-and-seo.md), [page copy](page-copy.md) for `BOOKING_URL`

## If you change this

- **Hits:** the one page edited.
- **Does not hit:** the home page.

## Surfaces

Visitors.

## See

- Source: `src/app`
