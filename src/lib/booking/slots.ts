import { BOOKING } from "./config";

export type Interval = { start: number; end: number }; // epoch ms, UTC

const MIN = 60_000;
const DAY = 24 * 60 * MIN;

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

// Host calendar day (IST) that a UTC instant falls on, as "YYYY-MM-DD".
export const hostDay = (t: number) =>
  new Date(t + BOOKING.hostOffsetMin * MIN).toISOString().slice(0, 10);

/**
 * Free slot start times (epoch ms) between now and the booking window.
 * busy: timed events that block time. bookedPerDay: existing bookings per host day.
 */
export function freeSlots(now: number, busy: Interval[], bookedPerDay: Record<string, number>): number[] {
  const { hostOffsetMin, durationMin, bufferMin, minNoticeHours, windowDays, maxPerDay, weeklyHours } = BOOKING;
  const step = (durationMin + bufferMin) * MIN;
  const earliest = now + minNoticeHours * 60 * MIN;
  const latest = now + windowDays * DAY;
  // Midnight of today in host time, expressed in UTC ms.
  const hostMidnight = Math.floor((now + hostOffsetMin * MIN) / DAY) * DAY - hostOffsetMin * MIN;
  const out: number[] = [];

  for (let d = 0; d <= windowDays; d++) {
    const dayStart = hostMidnight + d * DAY;
    const weekday = new Date(dayStart + hostOffsetMin * MIN).getUTCDay();
    const key = hostDay(dayStart);
    for (const [from, to] of weeklyHours[weekday] ?? []) {
      for (let s = dayStart + toMin(from) * MIN; s + durationMin * MIN <= dayStart + toMin(to) * MIN; s += step) {
        if (s < earliest || s > latest) continue;
        if ((bookedPerDay[key] ?? 0) >= maxPerDay) continue;
        // Slot plus trailing buffer must not touch any busy event (buffer applied on both sides).
        const clash = busy.some((b) => s < b.end + bufferMin * MIN && s + step > b.start);
        if (!clash) out.push(s);
      }
    }
  }
  return out;
}
