---
type: process
status: verified
verified: 2026-12-23, commit 9303453
title: Move or cancel
description: the guest changes a booking
consumes: [../objects/booking/manage-link.md, ../objects/booking/calendar-event.md, ../objects/booking/slots.md, ../objects/booking/booking-emails.md]
produces: [../objects/booking/calendar-event.md]
---

# Move or cancel

A guest moves or cancels from the emailed link.

## Input → Movement → Output

A signed link and an action go in. The server cancels pending emails, then changes or deletes the event. New emails or a cancellation notice come out.

## Why this shape

Old reminders must not fire for a time that no longer exists.

**Known gap:** on a move, reminders are cancelled before the event is moved (`src/app/api/booking/manage/route.ts:59`). If the move then fails, the booking keeps its old time with no reminders.

## Steps

1. Verify the token (`src/app/api/booking/manage/route.ts:38`)
2. Reject cancelled or past bookings (`src/app/api/booking/manage/route.ts:41`)
3. Cancel: drop emails, delete event, notify (`src/app/api/booking/manage/route.ts:45`)
4. Move: re-check slot, drop emails, move, reschedule (`src/app/api/booking/manage/route.ts:52`)

## If you change this

- **Hits:** `/booking/manage`, the manage route, pending reminders.
- **Does not hit:** new bookings.

## Surfaces

Guest, host calendar, team inbox.

## See

- Objects: [manage-link](../objects/booking/manage-link.md), [calendar-event](../objects/booking/calendar-event.md), [slots](../objects/booking/slots.md), [booking-emails](../objects/booking/booking-emails.md)
