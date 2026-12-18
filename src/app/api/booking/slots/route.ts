import { NextResponse } from "next/server";
import { BOOKING } from "@/lib/booking/config";
import { busyBetween } from "@/lib/booking/google";
import { freeSlots } from "@/lib/booking/slots";
import { verifyToken } from "@/lib/booking/token";

export const dynamic = "force-dynamic";

// ?exclude=<eventId>&t=<token> lets a guest moving their own booking see their current slot as free.
export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const id = url.searchParams.get("exclude") || "";
    const excludeId = id && verifyToken(id, url.searchParams.get("t") || "") ? id : undefined;
    const now = Date.now();
    const { busy, bookedPerDay } = await busyBetween(now, now + (BOOKING.windowDays + 1) * 86_400_000, excludeId);
    return NextResponse.json({ slots: freeSlots(now, busy, bookedPerDay), durationMin: BOOKING.durationMin });
  } catch (e) {
    console.error("[booking/slots]", e);
    return NextResponse.json({ error: "Calendar unavailable" }, { status: 503 });
  }
}
