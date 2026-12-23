# Booking system

`/book-a-call` books a 20-minute Google Meet call. Google Calendar is the source of truth (no database).
Everything about a booking, including the scheduled Resend email ids, is stored on the calendar event
(`extendedProperties.private`).

## Flow
1. Guest picks a slot (`/api/booking/slots`) and submits details (`/api/booking`).
2. We create the event, then via Resend: send the confirmation now, schedule a prep email (+45 min),
   reminders at 24h, 10h and 1h before, and email the team (`team@autoikigai.space`, plus an optional Slack webhook).
3. Every email carries a signed link to `/booking/manage` (move or cancel). Moving or cancelling cancels the
   pending Resend emails and schedules a fresh set.

Booking window is 28 days because Resend can only schedule up to 30 days ahead.
Email failures never fail a booking.

## Environment variables
| Name | Needed | Notes |
|---|---|---|
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN` | yes | already in use |
| `GOOGLE_CALENDAR_IDS` | no | comma list; first one receives bookings |
| `RESEND_API_KEY` | yes for emails | without it bookings still work, no emails go out |
| `RESEND_FROM` | recommended | default `AutoIkigai <team@updates.autoikigai.space>` (verified in Resend); the address must be on a verified domain |
| `BOOKING_SECRET` | recommended | random string; signs manage links. Falls back to `GOOGLE_CLIENT_SECRET` |
| `SLACK_BOOKINGS_WEBHOOK_URL` | no | Slack incoming webhook for new, moved and cancelled bookings |
| `NEXT_PUBLIC_SITE_URL` | no | defaults to `https://autoikigai.space` |

## Resend setup
Verify the sending domain in Resend (DNS records in Cloudflare). Prefer a subdomain such as
`mail.autoikigai.space` so booking emails do not share reputation with the Workspace mailbox.

## Editing copy
- What the call promises: `CALL_OUTCOMES` in `src/lib/booking/config.ts`. Only promise what you will deliver.
- Reminder timing: `REMINDER_HOURS` in the same file.
- Email text and design: `src/lib/booking/emails.ts`.
- Free guides: `src/lib/guides.ts` (also feed `/guides`, the sitemap and the emails).

## Checks
`npx tsx src/lib/booking/slots.check.ts` and `GOOGLE_CLIENT_SECRET=x npx tsx src/lib/booking/booking.check.ts`.
Also `npx tsx src/lib/booking/manage.check.ts`.
