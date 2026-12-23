---
type: object
cluster: booking
universe: live
status: verified
verified: 2026-12-23, commit 9303453
title: Manage link
description: signed link to move or cancel
entity: src/lib/booking/token.ts
---

# Manage link

A signed link lets a guest manage a booking without an account.

## Why this shape

An HMAC of the event ID needs no stored sessions.

## Shape

- `signToken`, `verifyToken`, `manageUrl` (`src/lib/booking/token.ts:7`, `:13`, `:21`)
- Secret: `BOOKING_SECRET`, else `GOOGLE_CLIENT_SECRET` (`src/lib/booking/token.ts:5`)

## Connected to

- **joins:** [calendar event](calendar-event.md), [booking emails](booking-emails.md)

## If you change this

- **Hits:** every link already emailed: changing the secret or format breaks them.
- **Does not hit:** the public booking page `/book-a-call`.

## Surfaces

Guests at `/booking/manage`; the manage and slots routes.

## See

- Source: `src/lib/booking/token.ts`
