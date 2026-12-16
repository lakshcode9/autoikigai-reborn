import { BOOKING, calendarIds } from "./config";
import { hostDay, type Interval } from "./slots";

const API = "https://www.googleapis.com/calendar/v3";
let cached: { token: string; exp: number } | null = null;

async function accessToken(): Promise<string> {
  if (cached && cached.exp > Date.now() + 60_000) return cached.token;
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID!,
      client_secret: process.env.GOOGLE_CLIENT_SECRET!,
      refresh_token: process.env.GOOGLE_REFRESH_TOKEN!,
      grant_type: "refresh_token",
    }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Google token refresh failed: ${res.status} ${await res.text()}`);
  const j = await res.json();
  cached = { token: j.access_token, exp: Date.now() + j.expires_in * 1000 };
  return cached.token;
}

async function gfetch(path: string, init?: RequestInit) {
  const res = await fetch(API + path, {
    ...init,
    headers: { Authorization: `Bearer ${await accessToken()}`, "Content-Type": "application/json" },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Google Calendar ${res.status}: ${await res.text()}`);
  return res.json();
}

type GEvent = {
  status?: string;
  transparency?: string;
  start?: { date?: string; dateTime?: string };
  end?: { date?: string; dateTime?: string };
  attendees?: { self?: boolean; responseStatus?: string }[];
  extendedProperties?: { private?: Record<string, string> };
};

/** Timed, non-free events across all blocking calendars, plus our bookings counted per host day. */
export async function busyBetween(from: number, to: number) {
  const busy: Interval[] = [];
  const bookedPerDay: Record<string, number> = {};
  for (const id of calendarIds()) {
    let pageToken: string | undefined;
    do {
      const q = new URLSearchParams({
        timeMin: new Date(from).toISOString(),
        timeMax: new Date(to).toISOString(),
        singleEvents: "true",
        maxResults: "2500",
        ...(pageToken ? { pageToken } : {}),
      });
      const j = await gfetch(`/calendars/${encodeURIComponent(id)}/events?${q}`);
      for (const e of (j.items ?? []) as GEvent[]) {
        // All-day events (holidays, reminders) and "free" events never block: this is what broke Cal.com.
        if (e.status === "cancelled" || e.transparency === "transparent" || !e.start?.dateTime || !e.end?.dateTime) continue;
        if (e.attendees?.some((a) => a.self && a.responseStatus === "declined")) continue;
        const start = Date.parse(e.start.dateTime);
        busy.push({ start, end: Date.parse(e.end.dateTime) });
        if (e.extendedProperties?.private?.autoikigai === "1") {
          const k = hostDay(start);
          bookedPerDay[k] = (bookedPerDay[k] ?? 0) + 1;
        }
      }
      pageToken = j.nextPageToken;
    } while (pageToken);
  }
  return { busy, bookedPerDay };
}

export async function createBooking(o: { start: number; name: string; email: string; description: string }) {
  const end = o.start + BOOKING.durationMin * 60_000;
  const q = "conferenceDataVersion=1&sendUpdates=all";
  const ev = await gfetch(`/calendars/${encodeURIComponent(calendarIds()[0])}/events?${q}`, {
    method: "POST",
    body: JSON.stringify({
      summary: `${BOOKING.eventTitle}: ${o.name}`,
      description: o.description,
      start: { dateTime: new Date(o.start).toISOString() },
      end: { dateTime: new Date(end).toISOString() },
      attendees: [{ email: o.email, displayName: o.name }],
      conferenceData: { createRequest: { requestId: crypto.randomUUID(), conferenceSolutionKey: { type: "hangoutsMeet" } } },
      extendedProperties: { private: { autoikigai: "1" } },
    }),
  });
  return { meetUrl: ev.hangoutLink as string | undefined };
}
