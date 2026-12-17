// ============================================================
// Centralized homepage content — Autoikigai
// Done-for-you B2B lead generation agency
// All text/data for homepage sections lives here.
// ============================================================

export interface MetricItem {
  value: string;
  label: string;
}

export const KEY_METRICS: MetricItem[] = [
  // Only facts already stated in the FAQ: no unbacked outcome numbers (see docs/brand-research.md)
  { value: "14", label: "Days from kickoff to first send" },
  { value: "0", label: "Emails sent from your main domain" },
  { value: "Monthly", label: "Rolling terms, no lock-in" },
];

export interface ProblemCard {
  id: string;
  tag: string;
  title: string;
  description: string;
  icon: string;
}

export const PROBLEM_CARDS: ProblemCard[] = [
  {
    id: "referrals",
    tag: "The Reality",
    title: "Inbound Has Plateaued",
    description: "Referrals and content got you here. They won't hit next quarter's pipeline target on their own, and lumpy inbound means missed quarters.",
    icon: "Users",
  },
  {
    id: "hiring",
    tag: "The Cost",
    title: "SDR Hires Ramp Slowly",
    description: "A new SDR costs a full salary, takes months to ramp, and often leaves before hitting quota. Your pipeline can't wait that long.",
    icon: "DollarSign",
  },
  {
    id: "diy",
    tag: "The Trap",
    title: "Spray-and-Pray Burns Your TAM",
    description: "Generic sequences to scraped lists tank deliverability and burn accounts you can't get back in front of for a year.",
    icon: "AlertTriangle",
  },
];

export interface BuildItem {
  step: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: string;
}

export const HOW_IT_WORKS: BuildItem[] = [
  {
    step: "01",
    title: "GTM Audit",
    description: "We review your offer, ICP, win data and current motion to find where pipeline is leaking.",
    deliverables: ["Offer review", "Buyer analysis", "Process gaps"],
    icon: "Search",
  },
  {
    step: "02",
    title: "ICP & Signals",
    description: "We map your ICP, build the account list, and layer buying signals so every sequence has a reason to land now.",
    deliverables: ["Account list", "Buyer personas", "Signal triggers"],
    icon: "Target",
  },
  {
    step: "03",
    title: "Infrastructure",
    description: "Separate sending domains with SPF/DKIM/DMARC and proper warmup. Your main domain stays untouched.",
    deliverables: ["Sending domains", "DNS authentication", "Inbox warmup"],
    icon: "Shield",
  },
  {
    step: "04",
    title: "Messaging",
    description: "Multichannel sequences across email and LinkedIn, written per persona and A/B tested. One email, one idea.",
    deliverables: ["Cold email sequences", "LinkedIn messages", "A/B testing"],
    icon: "FileText",
  },
  {
    step: "05",
    title: "Launch & Booking",
    description: "Replies handled within hours. Qualified prospects booked straight onto your team's calendar.",
    deliverables: ["Reply management", "Lead qualification", "Calendar bookings"],
    icon: "Calendar",
  },
];

// Legacy export for backward compatibility
export const WHAT_WE_BUILD = HOW_IT_WORKS;

export interface WhyPillar {
  icon: string;
  title: string;
  description: string;
}

export const WHY_AUTOIKIGAI: WhyPillar[] = [
  {
    icon: "Wallet",
    title: "One Engagement, Not a Team to Hire",
    description: "Strategy, data, sending infrastructure, copy and reply handling under one contract. No headcount, no tool stack, no data contracts.",
  },
  {
    icon: "Zap",
    title: "Live in 14 Days",
    description: "First sequences ship within 14 days. No ramp, no enablement, no guesswork.",
  },
  {
    icon: "ShieldCheck",
    title: "Measured on Pipeline",
    description: "Every part of the motion, from list to reply handling, is judged on one number: qualified meetings with your ICP.",
  },
];

export interface Capability {
  icon: string;
  title: string;
  metric: string;
}

// Hidden for now - no client results yet
export const CAPABILITIES: Capability[] = [
  { icon: "Target", title: "Target Enrichment", metric: "Decision-maker contacts" },
  { icon: "Shield", title: "Domain Protection", metric: "Zero primary domain risk" },
  { icon: "FileText", title: "Copywriting", metric: "Tested sequences" },
  { icon: "Calendar", title: "Calendar Routing", metric: "Direct bookings" },
  { icon: "Mail", title: "DNS Setup", metric: "SPF / DKIM / DMARC" },
  { icon: "Database", title: "Pipeline Tracking", metric: "Full analytics" },
  { icon: "TrendingUp", title: "Reply Management", metric: "Same-day responses" },
  { icon: "Zap", title: "Fast Launch", metric: "14-day setup" },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "Will this hurt my main email domain?",
    answer: "No. We set up separate sending domains with proper SPF, DKIM, and DMARC authentication. Your main domain is never used for cold outreach. If something goes wrong with a sending domain, your company email stays clean.",
  },
  {
    question: "How much of my time does this take?",
    answer: "About 2 hours upfront for the audit call and offer review. After that, you just show up to the meetings we book. We handle everything else: list building, infrastructure, copywriting, replies, and scheduling.",
  },
  {
    question: "What counts as a qualified meeting?",
    answer: "A decision-maker at a company matching your agreed ICP who shows up to the call. We define this together before we start. If they no-show or aren't a fit, it doesn't count.",
  },
  {
    question: "How fast will I see meetings?",
    answer: "First emails go out within 14 days of signing. When meetings land depends on your offer, ICP and sales cycle, and we give you an honest estimate on the first call.",
  },
  {
    question: "What if no meetings come in?",
    answer: "We tell you before we start whether your offer and market can work. If results stall, we change the list, offer or copy until they move.",
  },
  {
    question: "Do you lock me into a contract?",
    answer: "Engagements run month-to-month. You can stop anytime. We keep clients by getting results, not by locking them in.",
  },
];

export interface Founder {
  name: string;
  role: string;
  tagline: string;
  bio: string;
  funFact: string | null;
  image: string | null;
  imageFallbackBubbles?: string[];
  stats: { value: string; label: string }[];
  socials?: { label: string; url: string }[];
}

export const FOUNDERS: Founder[] = [
  {
    name: "Laksh Pujary",
    role: "Co-Founder & Systems",
    tagline: "The Builder",
    bio: "Builds and runs cold outbound systems for B2B founders. Handles infrastructure, copywriting, and lead qualification so you can focus on closing deals.",
    funFact: null,
    image: null,
    imageFallbackBubbles: [
      "Clay",
      "Instantly / Smartlead",
      "Apollo + n8n",
    ],
    stats: [
      { value: "14", label: "Days to launch" },
      { value: "1:1", label: "Client work" },
    ],
    socials: [
      { label: "GitHub", url: "https://github.com/lakshcode9" },
      { label: "Instagram", url: "https://instagram.com/lakshbuilds" },
    ],
  },
  {
    name: "Stefan Skarevski",
    role: "Co-Founder & Commercial",
    tagline: "The Closer",
    bio: "Drives commercial strategy, targeting, and founder partnerships. Ensures outbound converts interest into booked meetings and closed deals.",
    funFact: "Has never lost an arm wrestle.",
    image: "/skarevskiofficial_3687604576832686549_73724088050_1_2025-07-29.jpg",
    stats: [
      { value: "100%", label: "Turnkey delivery" },
      { value: "0", label: "Arm wrestles lost" },
    ],
    socials: [
      { label: "Instagram", url: "https://instagram.com/skarevskiofficial" },
    ],
  },
];

export const ABOUT = {
  builtWith: ["Clay", "Instantly", "Smartlead", "Apollo", "n8n"],
};

export const PLAYBOOKS_URL = "https://resources.autoikigai.space";
export const BOOKING_URL = "/book-a-call";

// Risk reversal text - used in Hero and CTA for consistency
export const GUARANTEE_TEXT = "We take on a limited number of clients at a time.";
