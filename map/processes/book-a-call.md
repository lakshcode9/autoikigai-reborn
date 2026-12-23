---
type: process
status: verified
verified: 2026-12-23, commit 9303453
title: Book a call
description: slot pick to calendar event and emails
consumes: [../objects/booking/booking-config.md, ../objects/booking/slots.md, ../objects/booking/manage-link.md, ../objects/booking/booking-emails.md]
produces: [../objects/booking/calendar-event.md]
---

# Book a call

A visitor books a discovery call.

## Input → Movement → Output

A chosen slot and contact details go in. The server re-checks the slot and writes the event. A Meet link and an email sequence come out.

## Why this shape

The calendar is written before any email, so an email failure never loses a booking.

## Steps

1. Page loads slots (`src/components/booking/BookingExperience.tsx:47`)
2. Rate limit and honeypot (`src/app/api/booking/route.ts:27`, `:32`)
3. Re-check the slot (`src/app/api/booking/route.ts:49`)
4. Create the event (`src/app/api/booking/route.ts:56`)
5. Send and schedule emails, store their IDs, notify the team (`src/app/api/booking/route.ts:60`)

## If you change this

- **Hits:** the booking page, the API route, what lands in the calendar.
- **Does not hit:** moving or cancelling.

## Surfaces

Guest, host calendar, team inbox.

## See

- Objects: [booking-config](../objects/booking/booking-config.md), [slots](../objects/booking/slots.md), [manage-link](../objects/booking/manage-link.md), [booking-emails](../objects/booking/booking-emails.md)
