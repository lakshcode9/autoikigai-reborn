export type Guide = {
  slug: string;
  title: string;
  blurb: string;
  description: string;
  minutes: number;
  updated: string;
  sections: { h: string; p?: string[]; list?: string[] }[];
};

export const GUIDES: Guide[] = [
  {
    slug: "outbound-readiness-checklist",
    title: "The outbound readiness checklist",
    blurb: "Seven checks to run before you send a single cold email.",
    description:
      "A practical checklist for B2B SaaS founders: offer, ideal customer, list, sending setup, message, follow-up and measurement. Run it before you start outbound.",
    minutes: 4,
    updated: "2026-12-19",
    sections: [
      {
        h: "Why a checklist",
        p: [
          "Most outbound that fails was never going to work, and the reason is rarely the email copy. It is usually an unclear offer, a list that is too broad, or a sending setup that lands in spam. Check these seven things first and you remove most of the risk.",
        ],
      },
      {
        h: "1. Your offer fits in one sentence",
        p: ["If you cannot say what you do, for whom, and the result they get, a cold email cannot either."],
        list: [
          "Format: We help [specific buyer] get [specific result] without [their usual pain].",
          "You are ready if a stranger could repeat it back after one read.",
        ],
      },
      {
        h: "2. You can name your ideal customer",
        list: [
          "Industry, company size, and the role that feels the problem most.",
          "One or two signals that show the problem is live (hiring for a role, a new funding round, a tool they just adopted).",
          "You are ready if you can describe the 50 best-fit companies without looking anything up.",
        ],
      },
      {
        h: "3. Your list is small, accurate and verified",
        list: [
          "Start with a few hundred well-chosen contacts, not thousands.",
          "Verify every address before sending. Bad addresses bounce, and bounces damage your sending reputation.",
          "You are ready if you would be comfortable explaining why each person is on the list.",
        ],
      },
      {
        h: "4. Your sending setup is separate and warmed up",
        list: [
          "Send from separate domains and mailboxes, never your main company domain.",
          "SPF, DKIM and DMARC set up on every sending domain.",
          "Two to four weeks of warmup before real volume.",
        ],
      },
      {
        h: "5. Your message is short and specific",
        list: [
          "One idea, one ask, a few short sentences.",
          "A real reason you are writing to this person, not a mail-merge compliment.",
          "You are ready if each email could not be sent to anyone else.",
        ],
      },
      {
        h: "6. You have a follow-up plan",
        p: ["Most replies come after the first email, not to it. Plan three to four touches over about two weeks, each adding something new instead of repeating yourself."],
      },
      {
        h: "7. You know what success looks like",
        list: [
          "Pick numbers up front: reply rate, positive replies, meetings booked.",
          "Keep bounces low and track them daily at the start.",
          "Decide how many weeks you will test before you change the offer or the list.",
        ],
      },
      {
        h: "How did you score?",
        p: ["Six or seven checks passed means you are close to ready. Fewer than five means fix those first. A short call usually finds the gaps faster than guessing."],
      },
    ],
  },
  {
    slug: "cold-email-founders-answer",
    title: "How to write a cold email a busy founder will answer",
    blurb: "A simple structure, with the mistakes that get emails ignored.",
    description:
      "A short guide to writing cold emails that get replies from busy B2B founders: relevance first, one clear ask, and no pitch decks.",
    minutes: 5,
    updated: "2026-12-19",
    sections: [
      {
        h: "Start from the reader",
        p: [
          "A founder reads your email in a few seconds, on a phone, between other things. They decide whether it is for them from the first line. Everything you write should earn the next sentence.",
        ],
      },
      {
        h: "The structure that works",
        list: [
          "Line 1: why you are writing to them specifically. Something real and checkable.",
          "Line 2: the problem you think they have, in their words, not yours.",
          "Line 3: what you do about it, in one plain sentence.",
          "Line 4: one small ask. A question is easier to answer than a meeting.",
        ],
      },
      {
        h: "An example",
        p: [
          "Subject: question about your onboarding",
          "Hi Sam, I noticed you are hiring your first two sales reps. Teams at that stage often find the pipeline is thinner than the quota. We build and run outbound for B2B software teams so reps start with qualified conversations. Worth a short chat, or is pipeline not the bottleneck right now?",
        ],
      },
      {
        h: "What gets emails ignored",
        list: [
          "Opening with who you are and how long you have existed.",
          "Long paragraphs, attachments, and several links.",
          "Compliments that could apply to anyone.",
          "Asking for 30 minutes on a calendar before they know why.",
          "Fake urgency and fake familiarity.",
        ],
      },
      {
        h: "Subject lines",
        p: ["Keep them short, lowercase if it suits you, and honest. A plain subject that looks like it came from a colleague beats a clever one that looks like marketing."],
      },
      {
        h: "Follow-ups",
        p: ["Follow up two or three times, a few days apart. Each one should add something: a relevant observation, a short example, or a simpler question. Never write 'just bumping this'."],
      },
      {
        h: "Always keep it human",
        p: ["Send as a real person from a real mailbox, include a clear way to opt out, and stop when someone says no. Good outbound is a respectful conversation, not a volume game."],
      },
    ],
  },
  {
    slug: "cold-email-deliverability-basics",
    title: "Cold email deliverability: set it up before you send",
    blurb: "Domains, authentication, warmup and volume, without the jargon.",
    description:
      "How to set up cold email so it reaches inboxes: separate sending domains, SPF, DKIM, DMARC, warmup, sensible volume and the bounce limits to watch.",
    minutes: 6,
    updated: "2026-12-19",
    sections: [
      {
        h: "Deliverability decides everything",
        p: [
          "You can write a brilliant email and still get no replies if it lands in spam. Inbox providers judge senders on reputation, and reputation is built or lost in the first few weeks. Set things up properly once and it keeps working.",
        ],
      },
      {
        h: "Use separate sending domains",
        p: [
          "Never send cold email from your main company domain. If a campaign goes badly, you do not want your customers' invoices and support replies caught up in it.",
        ],
        list: [
          "Buy two or three lookalike domains (for example getyourbrand and tryyourbrand).",
          "Point each to your website so it looks legitimate when someone checks.",
          "Keep two or three mailboxes per domain, not dozens.",
        ],
      },
      {
        h: "Authenticate every domain",
        list: [
          "SPF says which servers may send for your domain.",
          "DKIM adds a signature proving the message was not altered.",
          "DMARC tells receivers what to do when checks fail. Start with a monitoring policy.",
          "Google and Yahoo require these for bulk senders, and every inbox provider trusts senders who have them.",
        ],
      },
      {
        h: "Warm up before real volume",
        p: [
          "A brand new mailbox that suddenly sends hundreds of emails looks like spam. Warmup gradually builds a history of normal sending and replies. Plan two to four weeks, and start small: around 20 to 30 emails per mailbox per day is a common ceiling for cold outreach.",
        ],
      },
      {
        h: "Keep the email itself clean",
        list: [
          "Plain text or very light formatting beats designed newsletters.",
          "At most one link, and avoid link shorteners.",
          "No attachments in a first email.",
          "A clear way to opt out, and honour it immediately.",
        ],
      },
      {
        h: "Verify your list",
        p: ["Check every address before sending. Aim to keep bounces under about 2 percent. If bounces climb, stop and fix the list before sending more."],
      },
      {
        h: "Watch these every day at the start",
        list: [
          "Bounce rate: pause if it rises above a couple of percent.",
          "Spam complaints: Google asks senders to stay under 0.3 percent, and lower is better.",
          "Reply rate and where your emails land in tests.",
          "Any rejection notices in the mailbox itself.",
        ],
      },
      {
        h: "If something goes wrong",
        p: ["Stop sending from that mailbox, find the cause, and only restart at low volume once it is fixed. Pausing a few days is far cheaper than burning a domain."],
      },
    ],
  },
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);
