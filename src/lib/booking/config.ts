// All booking rules in one place. Times are host time (IST).
export const BOOKING = {
  // shortcut: IST has no DST, so a fixed +5:30 offset is exact; use a tz library if the host timezone changes
  hostOffsetMin: 330,
  durationMin: 20,
  bufferMin: 10,
  minNoticeHours: 12,
  // Resend can only schedule emails up to 30 days ahead, so every booking must fall inside that.
  windowDays: 28,
  maxPerDay: 4,
  // 0 = Sunday. [start, end] in host time. Placeholder hours: confirm with Laksh.
  // 18:00–23:00 IST = 7:30am–12:30pm US Eastern, 12:30–5:30pm UK.
  weeklyHours: {
    1: [["18:00", "23:00"]],
    2: [["18:00", "23:00"]],
    3: [["18:00", "23:00"]],
    4: [["18:00", "23:00"]],
    5: [["18:00", "23:00"]],
  } as Record<number, [string, string][]>,
  eventTitle: "Autoikigai discovery call",
};

// Calendars whose events block slots. Bookings are written to the first one.
export const calendarIds = () =>
  (process.env.GOOGLE_CALENDAR_IDS || "primary").split(",").map((s) => s.trim()).filter(Boolean);

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://autoikigai.space").replace(/\/$/, "");
export const HOST = { name: "Laksh", full: "Laksh Pujary", role: "Founder", email: "team@autoikigai.space" };

// What a visitor is promised on the call. Edit here; the page and the emails both read it.
export const CALL_OUTCOMES = [
  { title: "A straight read on your outbound", body: "Who you should target first, and whether outbound will work for your offer." },
  { title: "A sample first email, written for your company", body: "The kind of message your buyers would actually answer." },
  { title: "A one-page plan, emailed within 24 hours", body: "Yours to keep, whether or not we ever work together." },
];

// Reminder offsets before the call starts, in hours. Used by the email scheduler.
export const REMINDER_HOURS = [24, 10, 1] as const;
