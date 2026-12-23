---
type: object
cluster: site
universe: live
status: verified
verified: 2026-12-23, commit 9303453
title: Home page
description: the landing page and its sections
entity: src/app/page.tsx
---

# Home page

Eight sections in order.

## Why this shape

Each section is its own component, so one can be changed or reordered alone.

## Shape

- Section order (`src/app/page.tsx:11`)
- Case studies are filtered to lead-gen ones (`src/app/page.tsx:17`)

## Connected to

- **joins:** [page copy](page-copy.md), [case studies](case-studies.md)

## If you change this

- **Hits:** `/` only.
- **Does not hit:** `/offer`, `/demo`, `/careers`, which are [standalone pages](standalone-pages.md).

## Surfaces

Visitors.

## See

- Source: `src/app/page.tsx`
