---
type: object
cluster: site
universe: live
status: verified
verified: 2026-12-23, commit 9303453
title: Guides
description: free guides, also linked from booking emails
entity: src/lib/guides.ts
---

# Guides

The guides' content and metadata.

## Why this shape

One array feeds the pages, the sitemap, the booking page and the emails.

## Shape

- `GUIDES`, `guideBySlug` (`src/lib/guides.ts:11`, `:211`)
- Sitemap entries (`src/app/sitemap.ts:11`)
- Listed in emails (`src/lib/booking/emails.ts:79`)

## Connected to

- **joins:** [booking emails](../booking/booking-emails.md)

## If you change this

- **Hits:** `/guides`, the sitemap, `/book-a-call`, prep emails. A changed slug breaks links already emailed.
- **Does not hit:** slot logic.

## Surfaces

Visitors and booked guests.

## See

- Source: `src/lib/guides.ts`
