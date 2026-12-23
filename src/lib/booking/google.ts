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
  return res.status === 204 ? null : res.json();
}

type GEvent = {
  id?: string;
  status?: string;
  transparency?: string;
  start?: { date?: string; dateTime?: string };
  end?: { date?: string; dateTime?: string };
  attendees?: { self?: boolean; responseStatus?: string }[];
  extendedProperties?: { private?: Record<string, string> };
};

/** Timed, non-free events across all blocking calendars, plus our bookings counted per host day. */
export async function busyBetween(from: number, to: number, excludeId?: string) {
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
        if (e.id && e.id === excludeId) continue;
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

const cal = () => encodeURIComponent(calendarIds()[0]);

export type Booking = {
  id: string;
  start: number;
  end: number;
  name: string;
  email: string;
  company: string;
  tz: string;
  meetUrl?: string;
  cancelled: boolean;
  updated: string; // Google's last-modified time for the event
  emailIds: string[]; // "kind:resendId"
};

type FullEvent = GEvent & { hangoutLink?: string; updated?: string };

const toBooking = (ev: FullEvent): Booking | null => {
  const p = ev.extendedProperties?.private;
  if (!ev.id || p?.autoikigai !== "1" || !ev.start?.dateTime || !ev.end?.dateTime) return null;
  let emailIds: string[] = [];
  try { emailIds = JSON.parse(p.emailIds || "[]"); } catch { /* ignore corrupt value */ }
  return {
    id: ev.id,
    start: Date.parse(ev.start.dateTime),
    end: Date.parse(ev.end.dateTime),
    name: p.guestName || "",
    email: p.guestEmail || "",
    company: p.company || "",
    tz: p.tz || "UTC",
    meetUrl: ev.hangoutLink,
    cancelled: ev.status === "cancelled",
    updated: ev.updated || "",
    emailIds,
  };
};

export async function createBooking(o: {
  start: number; name: string; email: string; company: string; tz: string; description: string;
}): Promise<Booking> {
  const end = o.start + BOOKING.durationMin * 60_000;
  const q = "conferenceDataVersion=1&sendUpdates=all";
  const ev = await gfetch(`/calendars/${cal()}/events?${q}`, {
    method: "POST",
    body: JSON.stringify({
      summary: `${BOOKING.eventTitle}: ${o.name} (${o.company})`,
      description: o.description,
      start: { dateTime: new Date(o.start).toISOString() },
      end: { dateTime: new Date(end).toISOString() },
      attendees: [{ email: o.email, displayName: o.name }],
      conferenceData: { createRequest: { requestId: crypto.randomUUID(), conferenceSolutionKey: { type: "hangoutsMeet" } } },
      extendedProperties: {
        private: { autoikigai: "1", guestName: o.name, guestEmail: o.email, company: o.company, tz: o.tz, emailIds: "[]" },
      },
    }),
  });
  return toBooking(ev as FullEvent)!;
}

/** Null when the event is not one of ours. A cancelled event still returns, flagged cancelled. */
export async function getBooking(id: string): Promise<Booking | null> {
  try {
    return toBooking((await gfetch(`/calendars/${cal()}/events/${encodeURIComponent(id)}`)) as FullEvent);
  } catch {
    return null;
  }
}

export async function saveEmailIds(id: string, ids: string[]) {
  await gfetch(`/calendars/${cal()}/events/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify({ extendedProperties: { private: { emailIds: JSON.stringify(ids) } } }),
  });
}

export async function moveBooking(id: string, start: number): Promise<Booking> {
  const ev = await gfetch(`/calendars/${cal()}/events/${encodeURIComponent(id)}?sendUpdates=all`, {
    method: "PATCH",
    body: JSON.stringify({
      start: { dateTime: new Date(start).toISOString() },
      end: { dateTime: new Date(start + BOOKING.durationMin * 60_000).toISOString() },
      extendedProperties: { private: { emailIds: "[]" } },
    }),
  });
  return toBooking(ev as FullEvent)!;
}

export async function cancelBooking(id: string) {
  await gfetch(`/calendars/${cal()}/events/${encodeURIComponent(id)}?sendUpdates=all`, { method: "DELETE" });
}
