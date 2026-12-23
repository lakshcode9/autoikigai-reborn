// Run: npx tsx src/lib/booking/manage.check.ts
// A failed move or cancel must leave the guest's scheduled reminders alone,
// and every move must schedule new emails, including a move back to an earlier time.
import assert from "node:assert";
import { POST } from "@/app/api/booking/manage/route";
import { signToken } from "./token";

Object.assign(process.env, {
  BOOKING_SECRET: "test", RESEND_API_KEY: "test",
  GOOGLE_CLIENT_ID: "x", GOOGLE_CLIENT_SECRET: "x", GOOGLE_REFRESH_TOKEN: "x",
});

const start = Date.now() + 3 * 86_400_000;
const event = {
  id: "ev1", status: "confirmed", updated: "2026-01-01T00:00:00.000Z",
  start: { dateTime: new Date(start).toISOString() },
  end: { dateTime: new Date(start + 20 * 60_000).toISOString() },
  extendedProperties: { private: { autoikigai: "1", guestName: "A B", guestEmail: "a@example.com", tz: "UTC", emailIds: '["r24:abc"]' } },
};

let calendarWriteFails = true;
let calls: string[] = [];
let writes = 0;
const keys: string[] = []; // Resend replays or rejects a key it has seen in the last 24h
globalThis.fetch = (async (input: string | URL, init?: RequestInit) => {
  const url = String(input);
  const method = init?.method ?? "GET";
  const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
  if (url.includes("oauth2")) return json({ access_token: "t", expires_in: 3600 });
  if (url.includes("resend.com")) {
    calls.push(url.endsWith("/cancel") ? "cancel-email" : "send-email");
    const key = new Headers(init?.headers).get("Idempotency-Key");
    if (key) keys.push(key);
    return json({ id: "new" });
  }
  if (method === "PATCH" || method === "DELETE") {
    const to = init?.body ? JSON.parse(String(init.body)).start?.dateTime : undefined;
    calls.push(`calendar-${method}`);
    if (calendarWriteFails) return json({ error: "down" }, 500);
    if (to) {
      event.start.dateTime = to;
      event.end.dateTime = new Date(Date.parse(to) + 20 * 60_000).toISOString();
    }
    event.updated = new Date(Date.parse("2026-01-01") + ++writes * 1000).toISOString();
    return method === "DELETE" ? new Response(null, { status: 204 }) : json(event);
  }
  return json(url.includes("/events/ev1") ? event : { items: [] });
}) as typeof fetch;

// First free weekday 18:00 IST (12:30 UTC) at least two days out.
const slot = new Date();
slot.setUTCDate(slot.getUTCDate() + 2);
slot.setUTCHours(12, 30, 0, 0);
while ([0, 6].includes(slot.getUTCDay())) slot.setUTCDate(slot.getUTCDate() + 1);

const act = (body: object) =>
  POST(new Request("http://x/api/booking/manage", { method: "POST", body: JSON.stringify({ id: "ev1", t: signToken("ev1"), ...body }) }));

async function main() {
  console.error = () => {};
  for (const body of [{ action: "reschedule", start: slot.getTime() }, { action: "cancel" }]) {
    calendarWriteFails = true;
    calls = [];
    assert.equal((await act(body)).status, 502);
    assert(!calls.includes("cancel-email"), `${body.action}: reminders were cancelled although the calendar write failed`);

    calendarWriteFails = false;
    calls = [];
    assert.equal((await act(body)).status, 200);
    assert(calls.includes("cancel-email"), `${body.action}: old reminders were not cancelled`);
  }
  keys.length = 0;
  const other = slot.getTime() + 30 * 60_000;
  for (const to of [slot.getTime(), other, slot.getTime()]) {
    assert.equal((await act({ action: "reschedule", start: to })).status, 200);
  }
  assert.equal(new Set(keys).size, keys.length, "move back: an email reused an idempotency key, so Resend would not schedule it");
  process.stdout.write("manage ok\n");
}
main().catch((e) => { process.stdout.write(`${e.message}\n`); process.exit(1); });
