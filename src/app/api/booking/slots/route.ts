import { NextResponse } from "next/server";
import { BOOKING } from "@/lib/booking/config";
import { busyBetween } from "@/lib/booking/google";
import { freeSlots } from "@/lib/booking/slots";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const now = Date.now();
    const { busy, bookedPerDay } = await busyBetween(now, now + (BOOKING.windowDays + 1) * 86_400_000);
    return NextResponse.json({ slots: freeSlots(now, busy, bookedPerDay), durationMin: BOOKING.durationMin });
  } catch (e) {
    console.error("[booking/slots]", e);
    return NextResponse.json({ error: "Calendar unavailable" }, { status: 503 });
  }
}
