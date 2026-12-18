# AutoIkigai.Space: progress snapshot

Snapshot date: 2026-12-18. Compiled from the repo plus read-only checks of Instantly, GoDaddy, Slack and Notion. Nothing was changed in any of those tools.

## 1. One-line state

The public site and booking flow are built. Cold-email infrastructure (3 domains, 9 mailboxes) was bought and started warming today. **No campaign, no leads and no workflow exist yet, and Slack and Notion are both empty.**

## 2. Positioning (what the business is now)

- The repo history shows a pivot. The March 2026 `.planning/` docs describe a "client reactivation agency" for local service businesses (paving, fire/security, janitorial, arborist, sleep apnea; SMS-first, $2,000 setup plus per-appointment fee).
- Current site copy (Dec 2026) reads **"Outbound GTM for B2B SaaS and tech teams"**, aimed at US/UK founders and heads of sales.
- `.planning/` (PROJECT, SOPs, Loom scripts, sequences) is therefore **stale**. It still holds useful SOP structure but describes the old niche and old pricing.

## 3. Website (repo `lakshcode9/autoikigai-reborn`, Next.js 16, Vercel)

Done:
- Homepage rebuilt: paper/navy/brass palette, serif headlines, interactive scroll-driven 5-step pipeline, FAQ, CTA, pricing section.
- `/work` case studies (three anonymised lead-gen engagements), `/careers`, `/book-a-call`, `/offer`, `/demo`, `/reactivation` (legacy page kept).
- In-house booking replaced Cal.com: Google Calendar free/busy slots, Meet invites, team@ contact. Slots are 20 min, 18:00 to 23:00 IST weekdays, max 4 per day (hours are marked placeholder in `src/lib/booking/config.ts`).
- New logo (square seal with crossbar), favicons, OG share images, metadata for the SaaS/GTM positioning.
- Self-hosted fonts (fixed a Vercel build failure), pipeline-stack performance pass.
- Brand research doc at `docs/brand-research.md` (written 2026-12-17, with honest limits noted).
- Internal tooling already in the app: Supabase-backed login and dashboard (team, audit, analytics, profile) and an internal calling CRM under `public/crm` and `calling_temp2`.

Open or messy:
- `package.json` name is still `temp_app`; README is the create-next-app default.
- Stray files in the repo root: `build_output.txt`, `ts_errors.txt`, an Instagram jpg in `public/`, `_legacy_html/`, empty `calling_temp2/`.
- The Crator-clone redesign plan in `.planning/phases/01-website-redesign` was superseded by the later authority restyle.

## 4. Instantly (cold email), the "instantly thing"

Workspace: "My Organization", created 2026-12-16. Plan id `pid_g_v2`; Lead Finder is on the free tier.

| Domain (GoDaddy) | Registered | Mailboxes | Tracking domain |
|---|---|---|---|
| getautoikigai.space | 2026-11-13 | hannah, olivia, rathy | not set |
| joinautoikigai.space | 2026-12-16 | isla, grace, lucy | active |
| tryautoikigai.space | 2026-12-16 | angelina, athena, olivia | active |

- 9 mailboxes, all `status 1`, warmup on, slow ramp on. Warmup started 2026-12-18 and the warmup score is 0 on all nine, which is expected on day one.
- Each mailbox: 30/day limit, 10 min sending gap. Total ceiling is about 270/day, but real volume should stay far below that for the first 2 to 3 weeks.
- All three domains have auto-renew **off** and privacy on. They expire Nov and Dec 2027.
- Lead list: "Autoikigai - US B2B SaaS Outbound Agent - AI SDR Master Lead List". The list exists but a lead query returned nothing, so treat it as empty until confirmed in the UI.
- Campaigns: **0**. Workflows: **0**. Webhooks: **0**. DFY orders: 0. Unread replies: 0.

## 5. Slack

- Workspace `autoikigaiworkspace`. The only channel found is `#all-autoikigai`, created today, **zero messages**.
- No client channels, alert channels or integrations visible yet.

## 6. Notion

- Workspace "Laksh Pujary's Space", connected as team@autoikigai.space.
- Searches for "AutoIkigai" and "Instantly" returned **nothing**. Notion is a blank slate.

## 7. Other connected tools (available, not yet wired into a workflow)

Gmail (two accounts), Google Calendar (two), Drive, Docs, Sheets, Slides, GoDaddy, Granola and Wispr Flow (meeting notes), Apper, Higgsfield and ElevenLabs (creative), Looot (data enrichment), Product Hunt, Happenstance, Excalidraw, agentsverify (email verification).
Needing sign-in before use: Apollo, Clay, Salesforce, Monday, Outreach, ZoomInfo and the rest of the sales plugin set.

## 8. Gaps before first send

1. Lead source: nothing loaded. Needs enrichment (Looot, Apollo or Instantly Lead Finder), then verification (agentsverify) before upload.
2. Offer and copy: no sequence written. The old reactivation sequences do not apply.
3. DNS health: confirm SPF, DKIM and DMARC on all three domains, and a tracking domain for getautoikigai.space.
4. Campaign: create it in Instantly (paused), attach 9 mailboxes, start at 5 to 10 sends per mailbox per day.
5. Reply handling: decide where replies and "interested" leads go (see the HQ recommendation).
6. Booking hours: confirm real availability with Laksh.
7. Hygiene: auto-renew on domains, rename `temp_app`, rewrite the README, refresh or archive `.planning/`.

## 9. Headquarters decision

Recommendation is in the chat reply. Summary: **Notion is the HQ and the source of truth. Slack is the nervous system (alerts, replies, quick talk) and later the client-facing room.** Do not run two HQs.
