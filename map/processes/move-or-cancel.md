---
type: process
status: verified
verified: 2026-12-23, after the reminder-order fix
title: Move or cancel
description: the guest changes a booking
consumes: [../objects/booking/manage-link.md, ../objects/booking/calendar-event.md, ../objects/booking/slots.md, ../objects/booking/booking-emails.md]
produces: [../objects/booking/calendar-event.md]
---

# Move or cancel

A guest moves or cancels from the emailed link.

## Input → Movement → Output

A signed link and an action go in. The server changes or deletes the event, then cancels pending emails. New emails or a cancellation notice come out.

## Why this shape

Old reminders must not fire for a time that no longer exists.

The calendar is written first, so a failed write leaves the booking and its reminders as they were.

**Possible gap, not reproduced:** Resend keeps idempotency keys for 24 hours and ours are built from booking ID and start time (`src/lib/booking/schedule.ts:31`). Moving back to an earlier time within a day may schedule no new reminders.

## Steps

1. Verify the token (`src/app/api/booking/manage/route.ts:38`)
2. Reject cancelled or past bookings (`src/app/api/booking/manage/route.ts:41`)
3. Cancel: delete event, drop emails, notify (`src/app/api/booking/manage/route.ts:45`)
4. Move: re-check slot, move, drop old emails, reschedule (`src/app/api/booking/manage/route.ts:53`)

## If you change this

- **Hits:** `/booking/manage`, the manage route, pending reminders.
- **Does not hit:** new bookings.

## Surfaces

Guest, host calendar, team inbox.

## See

- Objects: [manage-link](../objects/booking/manage-link.md), [calendar-event](../objects/booking/calendar-event.md), [slots](../objects/booking/slots.md), [booking-emails](../objects/booking/booking-emails.md)
