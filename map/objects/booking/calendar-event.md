---
type: object
cluster: booking
universe: live
status: verified
verified: 2026-12-23, commit 9303453
title: Calendar event
description: the booking record itself
entity: src/lib/booking/google.ts
---

# Calendar event

A booking is a Google Calendar event. There is no database.

## Why this shape

The calendar already holds availability, so storing bookings there leaves nothing to keep in sync.

## Shape

- Private properties: `autoikigai`, `guestName`, `guestEmail`, `company`, `tz`, `emailIds` (`src/lib/booking/google.ts:130`)
- Writes go to the first calendar ID, all listed ones block time (`src/lib/booking/google.ts:50`, `:79`)
- All-day, free and declined events do not block (`src/lib/booking/google.ts:64`)
- Env: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`, `GOOGLE_CALENDAR_IDS`

## Connected to

- **owns:** the stored Resend email IDs
- **joins:** [slots](slots.md), [manage link](manage-link.md)

## If you change this

- **Hits:** every existing booking if a property name changes; the daily cap; cancelling of reminders.
- **Does not hit:** the page layout or email design.

## Surfaces

Guest (calendar invite), host calendar, the three booking API routes.

## See

- Source: `src/lib/booking/google.ts`
