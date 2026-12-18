// Run: GOOGLE_CLIENT_SECRET=test npx tsx src/lib/booking/booking.check.ts
import assert from "node:assert";
import { confirmation, internal, prep, reminder, when } from "./emails";
import { plan } from "./schedule";
import { manageUrl, signToken, verifyToken } from "./token";

const H = 3_600_000;
const now = Date.parse("2027-01-04T00:00:00Z");

// Token round trip, and tampering is rejected.
const t = signToken("evt1")!;
assert.ok(verifyToken("evt1", t));
assert.ok(!verifyToken("evt2", t), "token is bound to its event");
assert.ok(!verifyToken("evt1", t.slice(0, -1) + (t.endsWith("A") ? "B" : "A")), "tampered token rejected");
assert.ok(manageUrl("https://x.test", "evt1")!.includes("/booking/manage?id=evt1&t="));

// Sequence planning
const kinds = (start: number) => plan(start, now).map((p) => p.kind).join(",");
assert.equal(kinds(now + 5 * 24 * H), "prep,r24,r10,r1", "far call gets everything");
assert.equal(kinds(now + 20 * H), "prep,r10,r1", "24h reminder skipped when the call is under 24h away");
assert.equal(kinds(now + 12 * H), "prep,r10,r1");
assert.equal(kinds(now + 5 * H), "r1", "short notice: no prep email, only the 1h reminder");
assert.equal(kinds(now + 40 * 60_000), "", "too soon for any reminder");
assert.equal(kinds(now + 40 * 24 * H), "prep", "beyond Resend's window: nothing scheduled that far out");
const p24 = plan(now + 5 * 24 * H, now).find((p) => p.kind === "r24")!;
assert.equal(p24.at, now + 4 * 24 * H, "24h reminder is exactly 24h before");

// Emails render with the guest's timezone and carry the right links.
const ctx = { name: "Sam Rivera", start: Date.parse("2027-01-12T14:30:00Z"), tz: "America/New_York", meetUrl: "https://meet.google.com/abc", manageUrl: "https://x.test/m" };
assert.equal(when(ctx.start, ctx.tz).full, "Tuesday, January 12 at 9:30 AM EST");
for (const r of [confirmation(ctx), prep(ctx), reminder(ctx, 24), reminder(ctx, 10), reminder(ctx, 1)]) {
  assert.ok(r.html.includes("https://x.test/m") || r.text.includes("https://x.test/m"), r.subject);
  assert.ok(r.text.length > 40 && r.subject.length > 5);
  assert.ok(!/undefined|\[object/.test(r.html + r.text), "no template leaks: " + r.subject);
}
assert.ok(confirmation(ctx).subject.includes("9:30 AM EST"));
assert.ok(reminder(ctx, 24).subject.startsWith("Tomorrow"));
// HTML-escaping of guest input
const evil = confirmation({ ...ctx, name: "<script>x</script>" });
assert.ok(!evil.html.includes("<script>x"), "names are escaped");
assert.ok(internal({ ...ctx, email: "a@b.co", company: "<b>Co</b>", website: "", about: "hi" }).html.includes("&lt;b&gt;Co"));
console.log("booking ok");
