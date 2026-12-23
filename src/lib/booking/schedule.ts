import { HOST, REMINDER_HOURS, SITE_URL } from "./config";
import { cancelled, confirmation, internal, prep, reminder, type Ctx } from "./emails";
import { cancelEmail, sendEmail } from "./resend";
import { manageUrl } from "./token";
import type { Booking } from "./google";

const MIN = 60_000;
const HOUR = 60 * MIN;
const MAX_AHEAD = 29 * 24 * HOUR; // Resend schedules at most 30 days out

/** Pure: which scheduled emails apply to a call starting at `start`, given the current time. */
export function plan(start: number, now: number): { kind: string; at: number; hours?: number }[] {
  const out: { kind: string; at: number; hours?: number }[] = [];
  const ok = (at: number) => at > now + 2 * MIN && at < now + MAX_AHEAD;
  // Prep guides go out shortly after booking, only when the call is far enough away for them to be useful.
  if (start - now > 6 * HOUR) out.push({ kind: "prep", at: now + 45 * MIN });
  for (const h of REMINDER_HOURS) {
    const at = start - h * HOUR;
    if (ok(at)) out.push({ kind: `r${h}`, at, hours: h });
  }
  return out;
}

const ctxFor = (b: Booking, rescheduled = false): Ctx => ({
  name: b.name, start: b.start, tz: b.tz, meetUrl: b.meetUrl, manageUrl: manageUrl(SITE_URL, b.id), rescheduled,
});

/**
 * Sends the confirmation now and schedules prep and reminders. Returns "kind:id" entries to store for cancelling.
 * movedFrom: the event's `updated` value before a move. It keeps the idempotency keys of a move back to an
 * earlier time different from the first ones, while a repeat of the same request still shares them.
 */
export async function sendSequence(b: Booking, movedFrom?: string): Promise<string[]> {
  const ctx = ctxFor(b, movedFrom !== undefined);
  const key = movedFrom === undefined ? `${b.id}:${b.start}` : `${b.id}:${b.start}:${movedFrom}`;
  const jobs: { kind: string; run: () => Promise<string | null> }[] = [];

  // Google already sends the calendar invite, so we send no .ics of our own (it would create a duplicate event).
  const conf = confirmation(ctx);
  jobs.push({
    kind: "confirm",
    run: () => sendEmail({ to: b.email, replyTo: HOST.email, ...conf, idempotencyKey: `${key}:confirm`, tags: [{ name: "type", value: "booking-confirm" }] }),
  });

  for (const p of plan(b.start, Date.now())) {
    const r = p.kind === "prep" ? prep(ctx) : reminder(ctx, p.hours!);
    jobs.push({
      kind: p.kind,
      run: () => sendEmail({ to: b.email, replyTo: HOST.email, ...r, scheduledAt: p.at, idempotencyKey: `${key}:${p.kind}`, tags: [{ name: "type", value: `booking-${p.kind}` }] }),
    });
  }

  const results = await Promise.allSettled(jobs.map((j) => j.run()));
  const ids: string[] = [];
  results.forEach((r, i) => {
    if (r.status === "fulfilled" && r.value) ids.push(`${jobs[i].kind}:${r.value}`);
    else if (r.status === "rejected") console.error("[booking email]", jobs[i].kind, r.reason);
  });
  return ids;
}

/** Cancels every still-pending scheduled email for a booking (sent emails are ignored by Resend). */
export async function cancelSequence(ids: string[]) {
  await Promise.all(ids.filter((s) => !s.startsWith("confirm:")).map((s) => cancelEmail(s.slice(s.indexOf(":") + 1))));
}

export async function sendCancelled(b: Booking) {
  const ctx = ctxFor(b);
  await sendEmail({ to: b.email, replyTo: HOST.email, ...cancelled(ctx), tags: [{ name: "type", value: "booking-cancelled" }] });
}

export async function notifyTeam(b: Booking, extra: { website: string; about: string }, state: "new" | "moved" | "cancelled" = "new") {
  const mail = internal({
    ...ctxFor(b), email: b.email, company: b.company, ...extra, rescheduled: state === "moved", cancelled: state === "cancelled",
  });
  await sendEmail({ to: HOST.email, replyTo: b.email, ...mail, tags: [{ name: "type", value: "booking-internal" }] });
  // Optional Slack ping (incoming webhook) so a booking lands in #replies straight away.
  const hook = process.env.SLACK_BOOKINGS_WEBHOOK_URL;
  if (hook) {
    await fetch(hook, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: mail.subject }),
    }).catch(() => undefined);
  }
}
