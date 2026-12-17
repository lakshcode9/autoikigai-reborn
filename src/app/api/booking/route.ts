import { NextResponse } from "next/server";
import { BOOKING } from "@/lib/booking/config";
import { busyBetween, createBooking } from "@/lib/booking/google";
import { freeSlots } from "@/lib/booking/slots";

export const dynamic = "force-dynamic";

// shortcut: per-instance memory, resets on cold start; move to Upstash/Supabase if spam shows up
const hits = new Map<string, number[]>();
const limited = (ip: string) => {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
};

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429 });

  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  // Honeypot: real visitors never see or fill this field.
  if (str(body.fax, 100)) return NextResponse.json({ ok: true });

  const start = Number(body.start);
  const name = str(body.name, 100);
  const email = str(body.email, 200).toLowerCase();
  const company = str(body.company, 150);
  const website = str(body.website, 200);
  const about = str(body.about, 2000);
  if (!Number.isFinite(start) || !name || !company || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please fill in every required field with a valid email." }, { status: 400 });
  }

  try {
    // Race guard: re-check the slot against the live calendar right before writing.
    const now = Date.now();
    const { busy, bookedPerDay } = await busyBetween(now, now + (BOOKING.windowDays + 1) * 86_400_000);
    if (!freeSlots(now, busy, bookedPerDay).includes(start)) {
      return NextResponse.json({ error: "That slot was just taken. Pick another." }, { status: 409 });
    }
    const lines = [`Name: ${name}`, `Email: ${email}`, `Company: ${company}`];
    if (website) lines.push(`Website: ${website}`);
    if (about) lines.push("", "What they sell and to whom:", about);
    const { meetUrl } = await createBooking({ start, name, email, description: lines.join("\n") });
    return NextResponse.json({ ok: true, meetUrl });
  } catch (e) {
    console.error("[booking]", e);
    return NextResponse.json({ error: "Booking failed. Email team@autoikigai.space and we'll set it up." }, { status: 502 });
  }
}
