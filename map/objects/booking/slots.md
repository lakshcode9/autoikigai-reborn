---
type: object
cluster: booking
universe: live
status: verified
verified: 2026-12-23, commit 9303453
title: Slots
description: how free times are computed
entity: src/lib/booking/slots.ts
---

# Slots

Pure function from busy times to free start times.

## Why this shape

No I/O, so it can be checked alone and reused to re-check a slot just before writing.

## Shape

- `freeSlots(now, busy, bookedPerDay)` (`src/lib/booking/slots.ts:21`)
- Buffer applied on both sides of busy events (`src/lib/booking/slots.ts:39`)
- Fixed offset, no daylight saving (`src/lib/booking/config.ts:3`)
- Check: `npx tsx src/lib/booking/slots.check.ts`

## Connected to

- **owned-by:** [booking config](booking-config.md)
- **joins:** [calendar event](calendar-event.md)

## If you change this

- **Hits:** the slot list and the accept or reject answer when booking or moving.
- **Does not hit:** email timing, which is `plan()` in `src/lib/booking/schedule.ts:12`.

## Surfaces

`/api/booking/slots`, `/api/booking`, `/api/booking/manage`.

## See

- Source: `src/lib/booking/slots.ts`
