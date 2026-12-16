// All booking rules in one place. Times are host time (IST).
export const BOOKING = {
  // shortcut: IST has no DST, so a fixed +5:30 offset is exact; use a tz library if the host timezone changes
  hostOffsetMin: 330,
  durationMin: 20,
  bufferMin: 10,
  minNoticeHours: 12,
  windowDays: 60,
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
