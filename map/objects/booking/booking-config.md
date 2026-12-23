---
type: object
cluster: booking
universe: live
status: verified
verified: 2026-12-23, commit 9303453
title: Booking config
description: hours, reminders and call promises
entity: src/lib/booking/config.ts
---

# Booking config

Every booking rule, in host time (IST).

## Why this shape

One file, so the page, the API and the emails cannot disagree. The 28-day window stays inside Resend's 30-day scheduling limit.

## Shape

- `BOOKING`: offset, 20 min, buffer, notice, window, daily cap, weekly hours (`src/lib/booking/config.ts:2`)
- Hours are marked as a placeholder to confirm (`src/lib/booking/config.ts:11`)
- `calendarIds`, `SITE_URL`, `HOST` (`src/lib/booking/config.ts:24`)
- `CALL_OUTCOMES`, `REMINDER_HOURS` (`src/lib/booking/config.ts:31`, `:38`)

## Connected to

- **joins:** [slots](slots.md), [calendar event](calendar-event.md), [booking emails](booking-emails.md)

## If you change this

- **Hits:** slots offered, emails, the booking page's promises and host name.
- **Does not hit:** stored bookings; an existing event keeps its time.

## Surfaces

Visitors (page and emails); whoever edits availability.

## See

- Source: `src/lib/booking/config.ts`
