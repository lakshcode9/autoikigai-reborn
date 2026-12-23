---
type: object
cluster: site
universe: live
status: verified
verified: 2026-12-23, commit 9303453
title: Page copy
description: shared text for the pages
entity: src/lib/content.ts
---

# Page copy

Lists and links the sections render.

## Why this shape

Copy can be edited without touching layout.

## Shape

- `KEY_METRICS`, `PROBLEM_CARDS`, `HOW_IT_WORKS`, `WHY_AUTOIKIGAI`, `FAQ_ITEMS` (`src/lib/content.ts:12`)
- `BOOKING_URL`, `GUARANTEE_TEXT` (`src/lib/content.ts:230`, `:233`)

## Connected to

- **joins:** [home page](home-page.md)

## If you change this

- **Hits:** home sections, navbar and the booking buttons on offer, work and openclaw pages.
- **Does not hit:** the pipeline animation, whose text is in `src/components/ui/syntra-hero.tsx`; booking promises, which are in [booking config](../booking/booking-config.md).

## Surfaces

Visitors.

## See

- Source: `src/lib/content.ts`
