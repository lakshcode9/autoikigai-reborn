export interface CaseStudy {
  id: string;
  company: string;
  metric: string;
  description: string;
  tags: string[];
  // Extended fields for detailed pages
  industry: string;
  timeline: string;
  challenge: string;
  solution: string;
  results: {
    primary: string;
    secondary: string[];
  };
  technologies: string[];
  keyFeatures: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

// Real engagements only. Client names withheld; no numbers we can't back up.
export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "boston-hood-cleaning-leads",
    company: "Commercial hood cleaning company, Boston",
    metric: "1,323 scored restaurant leads",
    description:
      "A scored lead pipeline of commercial kitchens built from public health-inspection data, plus a website and a mobile dispatch dashboard for the owner.",
    tags: ["Lead Gen", "Local Services", "Data"],
    industry: "Commercial cleaning",
    timeline: "Paid pilot",
    challenge:
      "A kitchen exhaust cleaning company relied on referrals. They needed a steady list of restaurants likely to need cleaning, plus a way to work those leads from a phone.",
    solution:
      "We pulled Boston food-inspection records, scored every establishment on signals that predict a hood-cleaning need, then verified licences and owner contact details for the top tier. Leads were delivered in an installable mobile dashboard, alongside a new company website.",
    results: {
      primary: "1,323 scored leads delivered",
      secondary: [
        "55 licence-verified leads with owner phone numbers",
        "Installable mobile lead dispatch dashboard",
        "New company website",
      ],
    },
    technologies: ["Public inspection data", "Next.js", "PWA", "Python"],
    keyFeatures: [
      "Inspection-based lead scoring",
      "Owner phone enrichment",
      "Mobile-first dispatch dashboard",
    ],
  },
  {
    id: "miami-hood-cleaning-leads",
    company: "Hood cleaning company, Miami",
    metric: "9,845 scored leads",
    description:
      "A statewide-data lead list for a kitchen exhaust cleaner, scored from inspection and licensing records across two Florida districts.",
    tags: ["Lead Gen", "Local Services", "Data"],
    industry: "Commercial cleaning",
    timeline: "Single build",
    challenge:
      "The company wanted to reach restaurants before competitors, but had no systematic way to find who needed service.",
    solution:
      "We combined Florida restaurant inspection, licensing, new-opening and ownership-change records, then scored each business on how likely it was to need hood cleaning soon.",
    results: {
      primary: "9,845 scored leads delivered",
      secondary: [
        "Inspection + licensing data across two districts",
        "New openings and ownership changes flagged",
      ],
    },
    technologies: ["State licensing data", "Python", "CSV pipeline"],
    keyFeatures: [
      "Multi-source record matching",
      "Trigger-based scoring (new openings, owner changes)",
    ],
  },
  {
    id: "st-louis-cleaning-pipeline",
    company: "Commercial cleaning company, St. Louis",
    metric: "200 leads + mobile CRM",
    description:
      "A segmented lead list across restaurants, nursing homes and hospitals, delivered with call scripts and a mobile CRM.",
    tags: ["Lead Gen", "CRM", "Local Services"],
    industry: "Commercial cleaning",
    timeline: "Single build",
    challenge:
      "The owner wanted to move into restaurants, nursing homes and hospitals but had no list and no system to track calls.",
    solution:
      "We built a segmented list, wrote call scripts for each segment, and shipped a mobile CRM with invoice tracking so the team could work leads from the field.",
    results: {
      primary: "200 segmented leads delivered",
      secondary: [
        "100 restaurants, 68 nursing homes, 32 hospitals",
        "Call scripts per segment",
        "Mobile CRM with invoice tracking",
      ],
    },
    technologies: ["Next.js", "Supabase", "Vercel"],
    keyFeatures: ["Segment-specific scripts", "Mobile CRM", "Invoice tracking"],
  },
  {
    id: "hotel-ai-receptionist",
    company: "Business hotel, coastal Karnataka",
    metric: "36-month managed service",
    description:
      "An AI voice receptionist and WhatsApp concierge built into a hotel's existing phone system, sold as a build plus a multi-year managed service.",
    tags: ["Hospitality", "Voice AI", "WhatsApp"],
    industry: "Hospitality",
    timeline: "Milestone-based build, rollout in progress",
    challenge:
      "Every guest call and event enquiry went through the front desk. The hotel wanted calls answered consistently in a local voice without replacing its phone system or hiring more staff.",
    solution:
      "We scoped the build in three paid milestones: discovery and a voice proof, a staging build, then production and handover. The voice agent runs self-hosted behind the hotel's existing PBX. A separate WhatsApp bot on the Meta Cloud API answers event questions with quick-reply buttons and AI for free-form questions, and can broadcast approved templates to guest lists.",
    results: {
      primary: "Signed: paid build + 36-month managed service",
      secondary: [
        "Voice proof delivered: full demo call in the hotel's chosen voice",
        "Works with the hotel's existing phone system, no rip-and-replace",
        "WhatsApp event bot with quick replies and AI Q&A",
        "Production rollout in progress",
      ],
    },
    technologies: ["Self-hosted TTS", "PBX integration", "Meta WhatsApp Cloud API", "Supabase Edge Functions", "OpenAI"],
    keyFeatures: [
      "Local-voice phone agent",
      "Quick-reply event concierge",
      "Template broadcasts to guest lists",
      "Milestone billing with monthly managed service",
    ],
  },
  {
    id: "d2c-oil-brand-store",
    company: "Cold-pressed oil brand",
    metric: "Custom Shopify storefront",
    description:
      "A custom Shopify theme for a D2C cold-pressed oil brand, iterated release by release until the store matched the brand.",
    tags: ["D2C", "Shopify", "E-commerce"],
    industry: "D2C food & wellness",
    timeline: "Iterative, 26 theme releases",
    challenge:
      "The brand sells five cold-pressed oils and needed a storefront that felt premium and traditional rather than a stock Shopify template.",
    solution:
      "We built a custom theme with product pages for each oil line, a branded collection layout and product photography sections. A sync script pushes each theme release straight to Shopify, so changes ship quickly and every release is versioned.",
    results: {
      primary: "Delivered and paid in full",
      secondary: [
        "Custom theme across 5 product lines",
        "26 versioned theme releases",
        "Scripted deploys to Shopify",
      ],
    },
    technologies: ["Shopify", "Liquid", "Python"],
    keyFeatures: [
      "Per-product landing pages",
      "Branded collection banners",
      "Versioned theme releases",
      "One-command sync to Shopify",
    ],
  },
  {
    id: "streetwear-retail-platform",
    company: "Streetwear retailer, coastal Karnataka",
    metric: "Storefront + backend + staff app",
    description:
      "An online store, backend and staff tool for an independent streetwear shop moving from walk-in only to online.",
    tags: ["Retail", "Next.js", "Django"],
    industry: "Fashion retail",
    timeline: "Ongoing",
    challenge:
      "A single-outlet streetwear store sold only to walk-in customers and tracked staff pay by hand.",
    solution:
      "We built a Next.js storefront on a Django backend, deployed on Vercel and Render, plus a small installable web app for tracking staff salaries.",
    results: {
      primary: "Storefront and backend deployed",
      secondary: [
        "Next.js storefront with Django API",
        "Hosted on Vercel + Render",
        "Staff salary tracker as an installable web app",
      ],
    },
    technologies: ["Next.js", "Django", "Vercel", "Render"],
    keyFeatures: [
      "Product catalogue and storefront",
      "Custom backend",
      "Installable staff app",
    ],
  },
];
