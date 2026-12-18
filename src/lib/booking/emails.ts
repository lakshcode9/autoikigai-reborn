import { CALL_OUTCOMES, HOST, SITE_URL } from "./config";
import { GUIDES } from "@/lib/guides";

export type Ctx = {
  name: string;
  start: number;
  tz: string;
  meetUrl?: string;
  manageUrl?: string | null;
  rescheduled?: boolean;
};

export type Rendered = { subject: string; html: string; text: string };

const NAVY = "#1b2a5e";
const BRASS = "#a8863b";
const INK = "#14171f";
const MUTED = "#5c6373";
const PAPER = "#f7f5f0";
const CARD = "#fbfaf6";
const LINE = "#ddd7ca";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const first = (n: string) => n.trim().split(/\s+/)[0] || "there";

export function when(start: number, tz: string) {
  const day = new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "long", month: "long", day: "numeric" }).format(start);
  const time = new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "numeric", minute: "2-digit" }).format(start);
  const zone = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "short" })
    .formatToParts(start).find((p) => p.type === "timeZoneName")?.value ?? tz;
  return { day, time, zone, full: `${day} at ${time} ${zone}`, short: `${time} ${zone}` };
}

const button = (href: string, label: string, solid = true) =>
  `<a href="${esc(href)}" style="display:inline-block;padding:14px 26px;font-family:'Courier New',monospace;font-size:13px;letter-spacing:0.02em;text-decoration:none;${
    solid ? `background:${NAVY};color:#ffffff;` : `border:1px solid ${NAVY};color:${NAVY};`
  }">${esc(label)}</a>`;

const para = (html: string) => `<p style="margin:0 0 16px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.65;color:${INK};">${html}</p>`;

const callBox = (c: Ctx) => {
  const w = when(c.start, c.tz);
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 24px;border:1px solid ${LINE};background:#ffffff;">
    <tr><td style="padding:18px 20px;border-left:3px solid ${BRASS};">
      <div style="font-family:'Courier New',monospace;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:${MUTED};margin-bottom:6px;">Your call</div>
      <div style="font-family:Georgia,serif;font-size:22px;line-height:1.3;color:${INK};">${esc(w.day)}</div>
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;color:${INK};margin-top:2px;">${esc(w.time)} <span style="color:${MUTED};">${esc(w.zone)} &middot; 20 minutes &middot; Google Meet</span></div>
      ${c.meetUrl ? `<div style="margin-top:14px;">${button(c.meetUrl, "Join the call")}</div>` : ""}
    </td></tr></table>`;
};

const manageLine = (c: Ctx) =>
  c.manageUrl
    ? `<p style="margin:24px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:${MUTED};">Can&rsquo;t make it? <a href="${esc(c.manageUrl)}" style="color:${NAVY};">Move or cancel in one click</a>. It&rsquo;s fine, just don&rsquo;t leave an empty seat.</p>`
    : "";

function shell(preheader: string, heading: string, body: string, ctx: Ctx) {
  return `<!doctype html><html><body style="margin:0;padding:0;background:${PAPER};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${PAPER};">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PAPER};"><tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">
  <tr><td style="padding:0 0 20px;">
    <table role="presentation" cellpadding="0" cellspacing="0"><tr>
      <td width="36" height="36" align="center" valign="middle" style="width:36px;height:36px;background:${NAVY};color:#f7f5f0;font-family:Georgia,serif;font-size:20px;line-height:36px;">A</td>
      <td style="padding-left:12px;font-family:Georgia,serif;font-size:20px;color:${NAVY};">AutoIkigai<span style="color:${BRASS};">.</span></td>
    </tr></table>
  </td></tr>
  <tr><td style="background:${CARD};border:1px solid ${LINE};padding:36px 32px;">
    <h1 style="margin:0 0 20px;font-family:Georgia,serif;font-weight:500;font-size:28px;line-height:1.2;letter-spacing:-0.01em;color:${INK};">${heading}</h1>
    ${body}
    <p style="margin:28px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:${INK};">${esc(HOST.name)}<br><span style="color:${MUTED};font-size:14px;">${esc(HOST.role)}, AutoIkigai</span></p>
  </td></tr>
  <tr><td style="padding:18px 4px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:${MUTED};">
    You&rsquo;re getting this because you booked a call at autoikigai.space. Reply to this email and it reaches ${esc(HOST.name)} directly.
  </td></tr>
</table></td></tr></table></body></html>`;
}

const guideList = (html = true) =>
  html
    ? GUIDES.map(
        (g) => `<tr><td style="padding:12px 0;border-top:1px solid ${LINE};">
          <a href="${SITE_URL}/guides/${g.slug}" style="font-family:Georgia,serif;font-size:18px;color:${NAVY};text-decoration:none;">${esc(g.title)}</a>
          <div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.55;color:${MUTED};margin-top:3px;">${esc(g.blurb)} <span style="color:${BRASS};">${g.minutes} min read</span></div></td></tr>`,
      ).join("")
    : GUIDES.map((g) => `- ${g.title} (${g.minutes} min): ${SITE_URL}/guides/${g.slug}`).join("\n");

export function confirmation(c: Ctx): Rendered {
  const w = when(c.start, c.tz);
  const intro = c.rescheduled ? "Done. Your call has moved." : `Thanks ${esc(first(c.name))}. You&rsquo;re on my calendar.`;
  const html = shell(
    `${w.full}. Here is what to expect.`,
    c.rescheduled ? "New time confirmed" : "You&rsquo;re booked",
    `${para(intro)}${callBox(c)}
    ${para(`<strong>What you&rsquo;ll leave with:</strong>`)}
    <ul style="margin:0 0 20px;padding-left:20px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.65;color:${INK};">${CALL_OUTCOMES.map((o) => `<li style="margin-bottom:6px;">${esc(o.title)}</li>`).join("")}</ul>
    ${para(`<strong>One thing that helps:</strong> reply to this email with one line on what you sell and who you sell to. I&rsquo;ll read it before we talk, so the 20 minutes go on your business instead of introductions.`)}
    ${manageLine(c)}`,
    c,
  );
  const text = `${c.rescheduled ? "Your call has moved." : `You're booked, ${first(c.name)}.`}

${w.full} (20 minutes, Google Meet)
${c.meetUrl ? `Join: ${c.meetUrl}\n` : ""}
What you'll leave with:
${CALL_OUTCOMES.map((o) => `- ${o.title}`).join("\n")}

One thing that helps: reply with one line on what you sell and who you sell to. I'll read it before we talk.
${c.manageUrl ? `\nMove or cancel: ${c.manageUrl}\n` : ""}
${HOST.name}, ${HOST.role}, AutoIkigai`;
  return { subject: `${c.rescheduled ? "Moved" : "You're booked"}: ${w.full}`, html, text };
}

export function prep(c: Ctx): Rendered {
  const w = when(c.start, c.tz);
  const html = shell(
    "Three short reads that make our 20 minutes count.",
    "Before we talk",
    `${para(`Three short guides we wrote for founders getting started with outbound. Read one, or all three. Either way you&rsquo;ll show up with sharper questions.`)}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 20px;">${guideList()}<tr><td style="border-top:1px solid ${LINE};"></td></tr></table>
    ${para(`It also helps to have these ready: your website, who your best customers are, and roughly what one new customer is worth to you.`)}
    ${callBox(c)}${manageLine(c)}`,
    c,
  );
  const text = `Before we talk (${w.full})

Three short guides for founders getting started with outbound:
${guideList(false)}

Have ready: your website, who your best customers are, and roughly what a new customer is worth.
${c.meetUrl ? `\nJoin: ${c.meetUrl}` : ""}${c.manageUrl ? `\nMove or cancel: ${c.manageUrl}` : ""}

${HOST.name}`;
  return { subject: "Three short reads before our call", html, text };
}

export function reminder(c: Ctx, hours: number): Rendered {
  const w = when(c.start, c.tz);
  const copy =
    hours >= 20
      ? { subject: `Tomorrow at ${w.short}: your AutoIkigai call`, head: "See you tomorrow", pre: "Quick reminder, with everything you need.",
          body: `${para(`Just confirming we&rsquo;re on for tomorrow. I&rsquo;ve been looking forward to hearing about what you&rsquo;re building.`)}${callBox(c)}${para(`If you haven&rsquo;t yet, reply with <strong>the one outbound problem you most want solved</strong>. I&rsquo;ll bring ideas on it.`)}` }
      : hours >= 5
      ? { subject: `In about ${hours} hours: your call at ${w.short}`, head: `Your call is in ${hours} hours`, pre: "Join link inside.",
          body: `${para(`A short reminder. The link below is all you need.`)}${callBox(c)}${para(`Prefer a quick skim first? <a href="${SITE_URL}/guides/${GUIDES[0].slug}" style="color:${NAVY};">${esc(GUIDES[0].title)}</a> takes ${GUIDES[0].minutes} minutes.`)}` }
      : { subject: `Starting in 1 hour: join link inside`, head: "We start in an hour", pre: "Join link inside.",
          body: `${para(`See you in an hour. Find a quiet spot and have your website open if you can.`)}${callBox(c)}` };
  const html = shell(copy.pre, copy.head, `${copy.body}${manageLine(c)}`, c);
  const text = `${copy.head}.

${w.full} (20 minutes, Google Meet)
${c.meetUrl ? `Join: ${c.meetUrl}` : ""}${c.manageUrl ? `\nMove or cancel: ${c.manageUrl}` : ""}

${HOST.name}`;
  return { subject: copy.subject, html, text };
}

export function cancelled(c: Ctx): Rendered {
  const html = shell(
    "Your call is cancelled. Rebook any time.",
    "Call cancelled",
    `${para(`No problem, ${esc(first(c.name))}. Your call is cancelled and the calendar invite has been removed.`)}
    ${para(`If you&rsquo;d like to talk another time, pick a slot that suits you.`)}
    <div style="margin:0 0 8px;">${button(`${SITE_URL}/book-a-call`, "Book a new time")}</div>`,
    c,
  );
  const text = `Your call is cancelled, ${first(c.name)}.\n\nRebook any time: ${SITE_URL}/book-a-call\n\n${HOST.name}`;
  return { subject: "Your call is cancelled", html, text };
}

export function internal(o: Ctx & { email: string; company: string; website: string; about: string; rescheduled?: boolean; cancelled?: boolean }): Rendered {
  const w = when(o.start, "Asia/Kolkata");
  const g = when(o.start, o.tz);
  const kind = o.cancelled ? "Cancelled" : o.rescheduled ? "Moved" : "New booking";
  const rows = [
    ["Name", o.name], ["Email", o.email], ["Company", o.company], ["Website", o.website], ["Their time", g.full], ["Your time (IST)", w.full],
  ].filter(([, v]) => v);
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#14171f;">
    <h2 style="font-family:Georgia,serif;margin:0 0 12px;">${kind}: ${esc(o.name)} (${esc(o.company)})</h2>
    <table cellpadding="4" style="border-collapse:collapse;">${rows.map(([k, v]) => `<tr><td style="color:#5c6373;">${k}</td><td>${esc(v)}</td></tr>`).join("")}</table>
    ${o.about ? `<p style="margin-top:16px;"><strong>What they sell and to whom</strong><br>${esc(o.about).replace(/\n/g, "<br>")}</p>` : ""}
    ${o.meetUrl ? `<p><a href="${esc(o.meetUrl)}">Meet link</a></p>` : ""}
    <p style="color:#5c6373;font-size:13px;">Prep before the call: research the company, draft a sample first email, log it in Notion Leads.</p></div>`;
  const text = `${kind}: ${o.name} (${o.company})\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n${o.about ? `\nWhat they sell:\n${o.about}\n` : ""}${o.meetUrl ? `\nMeet: ${o.meetUrl}` : ""}`;
  return { subject: `${kind}: ${o.name}, ${o.company}, ${g.full}`, html, text };
}
