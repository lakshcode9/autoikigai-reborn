# Session log

Every session that changes something or makes a decision adds an entry at the top: date, what was done, what was decided, what is open.
Read the latest entries before starting. Notion (AutoIkigai HQ) holds the business record: offer, campaigns, ICP, leads.

## 2026-12-25 (late night): first 10 openers, checked

- Laksh dropped the warm-up tip email as too basic. New email 1 gives each company a ready first line its SDR could send to its buyer. Laksh liked this direction.
- 10 written, on the Campaign 1 page in Notion. Not approved, not sent.
- Company sites and job boards: role seen open at Strada, Rebuild, Pylon, SourceWhale, Fliplet. Hold Octup (careers link goes to a deactivated job-board account). Not confirmed: Comp AI, Parq, Skedda, Chamelio.
- Laksh then approved email 1 for those 5; ticked "Approved to send" on their leads. Not sent.
- Open: sending mailbox and mailing address, follow-ups (promised in email 1, not written), confirm the other roles.

## 2026-12-25 (night): outreach status and email 1

- From the team@ inbox: 21 cold emails to 11 people (Dec 19 to 23), no replies or bounces found. Four of them got email 1 twice.
- Added to Notion Leads: Emails sent, First sent, Last sent, Replied. Filled for the 11.
- Final draft of email 1 is at the top of the Campaign 1 page in Notion. Not approved, not sent.
- Open: approval of email 1, mailing address, approval of leads.

## 2026-12-25 (evening): scaled the list

- Laksh decided: companies up to about 250 staff are fine, and any country is fine if the company can pay about $1000 a month.
- Verified with agentsverify and added to Notion Leads (Source: Apify, unapproved): 68 usable contacts, plus 3 marked Risky (shared inbox or wrong domain). Invalid and catch-all left out.
- Apify spend about $3.80 of the $5 monthly credit. The rest cannot be used on these two actors this month: the free plan stops harvestapi profile search and profile scraper after 10 runs.
- Open: approval of leads and of email 1, unsubscribe line and mailing address.

## 2026-12-25 (later): first Apify lead list

- Got 16 contacts at 12 companies hiring SDRs, $0.73 of a $1 cap. 10 emails at 8 companies marked valid by the scraper. Not checked in agentsverify, not added to Notion, none approved. The CSV was sent in chat and is not in the repo.
- Apify works through its REST API: token saved as a network secret for api.apify.com on the personal cloud environment `autoikigai-reborn`. No connector needed.
- Pipeline: valig/linkedin-jobs-scraper, harvestapi/linkedin-company (size filter), harvestapi/linkedin-profile-search, harvestapi/linkedin-profile-scraper with email search.
- Free Apify plan: $5 a month, profile scraper stops at 10 profiles per run.
- Size is the bottleneck: of 91 hiring companies, only 19 were small enough (up to about 250 staff). Next run: filter job searches harder before paying for company lookups.
- Open: agentsverify check, add to Notion Leads, approval.

## 2026-12-25: campaign readiness and first-email direction

- Checked Instantly (read only): 9 mailboxes at 100% warmup health after 7 days, DNS passes on all 3 domains. No campaign, lead list empty.
- Suggested first send: 4 January 2027 or later, 5 to 10 per mailbox per day.
- Already decided, see Notion: audience (US/UK B2B SaaS, 10 to 200 people, founder or sales head), offer (The Offer), draft sequence (Campaign 1 page, not approved).
- Laksh wants email 1 rewritten: story-style, curiosity subject line (like "Cold email ft. President of OpenAI"), no meeting ask or selling, only earns a reply. The email itself shows what clients would get.
- Decided: Campaign 1 goes only to companies with an open SDR or BDR role (recorded on the Notion campaign page).
- Ran a 10-company SDR-hiring test on Looot ($1.13, cap $2): 6 contacts saved to Notion Leads, none approved or verified. Wrong or stale person for 5 companies, so check each contact by hand or filter harder before scaling.
- Open: new email 1 draft and approval, lead list, unsubscribe line and mailing address, tracking domain for getautoikigai.space.
- Email 1 candidate (SDR angle, subject "the SDR you haven't hired yet") is on the Notion campaign page, not approved. Wording rules from Laksh: story-like, gives value, no meeting ask, no cringe closing question.
- The 5 valid test emails passed agentsverify and are marked in Notion Leads. Teero is risky: hold.
- Cost: Looot test was about $0.19 per contact, mostly job search and role lookup.
- Next: scrape the list with Apify. The current connector cannot run these actors. Add a custom connector with this URL, then test 10 companies, capped at $1:
  `https://mcp.apify.com/?tools=valig/linkedin-jobs-scraper,harvestapi/linkedin-profile-search,harvestapi/linkedin-profile-scraper,get-actor-run,get-dataset-items`

