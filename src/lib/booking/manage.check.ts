// Run: npx tsx src/lib/booking/manage.check.ts
// A failed move or cancel must leave the guest's scheduled reminders alone.
import assert from "node:assert";
import { POST } from "@/app/api/booking/manage/route";
import { signToken } from "./token";

Object.assign(process.env, {
  BOOKING_SECRET: "test", RESEND_API_KEY: "test",
  GOOGLE_CLIENT_ID: "x", GOOGLE_CLIENT_SECRET: "x", GOOGLE_REFRESH_TOKEN: "x",
});

const start = Date.now() + 3 * 86_400_000;
const event = {
  id: "ev1", status: "confirmed",
  start: { dateTime: new Date(start).toISOString() },
  end: { dateTime: new Date(start + 20 * 60_000).toISOString() },
  extendedProperties: { private: { autoikigai: "1", guestName: "A B", guestEmail: "a@example.com", tz: "UTC", emailIds: '["r24:abc"]' } },
};

let calendarWriteFails = true;
let calls: string[] = [];
globalThis.fetch = (async (input: string | URL, init?: RequestInit) => {
  const url = String(input);
  const method = init?.method ?? "GET";
  const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
  if (url.includes("oauth2")) return json({ access_token: "t", expires_in: 3600 });
  if (url.includes("resend.com")) {
    calls.push(url.endsWith("/cancel") ? "cancel-email" : "send-email");
    return json({ id: "new" });
  }
  if (method === "PATCH" || method === "DELETE") {
    calls.push(`calendar-${method}`);
    if (calendarWriteFails) return json({ error: "down" }, 500);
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
  process.stdout.write("manage ok\n");
}
main().catch((e) => { process.stdout.write(`${e.message}\n`); process.exit(1); });
