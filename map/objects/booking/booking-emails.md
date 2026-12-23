---
type: object
cluster: booking
universe: live
status: verified
verified: 2026-12-23, commit 9303453
title: Booking emails
description: what is sent and when
entity: src/lib/booking/emails.ts
---

# Booking emails

Email text lives in `emails.ts`, timing in `schedule.ts`, delivery in `resend.ts`.

## Why this shape

Reminders are scheduled in Resend at booking time, so no cron job is needed.

## Shape

- Templates: confirmation, prep, reminder, cancelled, internal (`src/lib/booking/emails.ts:88`)
- Timing: `plan()` (`src/lib/booking/schedule.ts:12`)
- Sending and cancelling (`src/lib/booking/resend.ts:37`, `:58`)
- Team notice and optional Slack ping (`src/lib/booking/schedule.ts:72`)
- Env: `RESEND_API_KEY`, `RESEND_FROM`, `SLACK_BOOKINGS_WEBHOOK_URL`
- Check: `GOOGLE_CLIENT_SECRET=x npx tsx src/lib/booking/booking.check.ts`; move and cancel order: `npx tsx src/lib/booking/manage.check.ts`

## Connected to

- **joins:** [guides](../site/guides.md), [manage link](manage-link.md), [calendar event](calendar-event.md)

## If you change this

- **Hits:** what guests and the team receive.
- **Does not hit:** whether a booking succeeds: email failures are caught (`src/app/api/booking/route.ts:59`).

## Surfaces

Guest inbox, team inbox, Slack if configured.

## See

- Source: `src/lib/booking/emails.ts`
