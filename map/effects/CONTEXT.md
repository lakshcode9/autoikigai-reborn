# Effects: what to open before a change

| If you are changing | Open |
|---|---|
| hours, call length, daily cap | [booking config](../objects/booking/booking-config.md), [slots](../objects/booking/slots.md) |
| what is stored on a booking | [calendar event](../objects/booking/calendar-event.md), [move or cancel](../processes/move-or-cancel.md) |
| an email or its timing | [booking emails](../objects/booking/booking-emails.md) |
| the booking secret | [manage link](../objects/booking/manage-link.md) |
| a guide or its slug | [guides](../objects/site/guides.md), [booking emails](../objects/booking/booking-emails.md) |
| a case study | [case studies](../objects/site/case-studies.md) |
| homepage text or order | [home page](../objects/site/home-page.md), [page copy](../objects/site/page-copy.md) |
| a public URL | [layout and SEO](../objects/site/layout-and-seo.md), [standalone pages](../objects/site/standalone-pages.md) |

## Pointing in from outside

Not visible from the code. The owner is not sure whether anything else does.

- Vercel env vars and project settings (names are on the booking cards).
- Resend domain, Google OAuth client, Slack webhook.
- Links already emailed to guests: `/booking/manage`, `/guides/...`.
