import { NextResponse } from "next/server";
import { BOOKING, SITE_URL } from "@/lib/booking/config";
import { busyBetween, cancelBooking, getBooking, moveBooking, saveEmailIds } from "@/lib/booking/google";
import { cancelSequence, notifyTeam, sendCancelled, sendSequence } from "@/lib/booking/schedule";
import { freeSlots } from "@/lib/booking/slots";
import { manageUrl, verifyToken } from "@/lib/booking/token";

export const dynamic = "force-dynamic";

const hits = new Map<string, number[]>();
const limited = (ip: string) => {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 20;
};

const publicView = (b: NonNullable<Awaited<ReturnType<typeof getBooking>>>) => ({
  id: b.id, start: b.start, name: b.name, tz: b.tz, meetUrl: b.meetUrl, cancelled: b.cancelled,
  past: b.start < Date.now(), durationMin: BOOKING.durationMin,
});

export async function GET(req: Request) {
  const url = new URL(req.url);
  const id = url.searchParams.get("id") || "";
  if (!verifyToken(id, url.searchParams.get("t") || "")) return NextResponse.json({ error: "Invalid link." }, { status: 404 });
  const b = await getBooking(id);
  if (!b) return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  return NextResponse.json(publicView(b));
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429 });
  const body = await req.json().catch(() => null);
  const id = typeof body?.id === "string" ? body.id : "";
  if (!verifyToken(id, typeof body?.t === "string" ? body.t : "")) return NextResponse.json({ error: "Invalid link." }, { status: 403 });

  const b = await getBooking(id);
  if (!b || b.cancelled) return NextResponse.json({ error: "This booking is already cancelled." }, { status: 410 });
  if (b.start < Date.now()) return NextResponse.json({ error: "This call has already happened." }, { status: 410 });

  try {
    if (body.action === "cancel") {
      // Calendar first: if the write fails, the booking and its reminders stay as they were.
      await cancelBooking(id);
      await cancelSequence(b.emailIds);
      await Promise.allSettled([sendCancelled(b), notifyTeam(b, { website: "", about: "" }, "cancelled")]);
      return NextResponse.json({ ok: true });
    }

    if (body.action === "reschedule") {
      const start = Number(body.start);
      const now = Date.now();
      const { busy, bookedPerDay } = await busyBetween(now, now + (BOOKING.windowDays + 1) * 86_400_000, id);
      if (!Number.isFinite(start) || !freeSlots(now, busy, bookedPerDay).includes(start)) {
        return NextResponse.json({ error: "That slot is no longer available. Pick another." }, { status: 409 });
      }
      const moved = await moveBooking(id, start);
      await cancelSequence(b.emailIds);
      try {
        const ids = await sendSequence(moved, b.updated);
        await saveEmailIds(id, ids);
        await notifyTeam(moved, { website: "", about: "" }, "moved");
      } catch (e) {
        console.error("[booking reschedule emails]", e);
      }
      return NextResponse.json({ ok: true, start: moved.start, manage: manageUrl(SITE_URL, id) });
    }
    return NextResponse.json({ error: "Unknown action." }, { status: 400 });
  } catch (e) {
    console.error("[booking/manage]", e);
    return NextResponse.json({ error: "Something went wrong. Email team@autoikigai.space." }, { status: 502 });
  }
}
