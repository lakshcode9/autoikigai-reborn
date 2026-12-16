"use client";

import { useEffect, useMemo, useState } from "react";

const CONTACT = "team@autoikigai.space";

const dayKey = (t: number, tz: string) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(t);
const fmt = (t: number, tz: string, o: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { timeZone: tz, ...o }).format(t);

const field = "w-full border px-3 py-2.5 text-sm bg-white outline-none focus:border-[var(--accent-color)]";
const border = { borderColor: "var(--border-default)" };

export function BookingWidget() {
  const [tz, setTz] = useState("UTC");
  const [slots, setSlots] = useState<number[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<number | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ email: string } | null>(null);

  const load = () => {
    setLoadError(false);
    fetch("/api/booking/slots", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((j) => setSlots(j.slots))
      .catch(() => setLoadError(true));
  };

  useEffect(() => {
    setTz(Intl.DateTimeFormat().resolvedOptions().timeZone);
    load();
  }, []);

  const byDay = useMemo(() => {
    const m = new Map<string, number[]>();
    for (const s of slots ?? []) {
      const k = dayKey(s, tz);
      m.set(k, [...(m.get(k) ?? []), s]);
    }
    return m;
  }, [slots, tz]);

  const zones = useMemo(() => {
    try {
      return (Intl as unknown as { supportedValuesOf: (k: string) => string[] }).supportedValuesOf("timeZone");
    } catch {
      return [tz];
    }
  }, [tz]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (slot == null) return;
    setSending(true);
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch("/api/booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, start: slot }),
    }).catch(() => null);
    const j = res ? await res.json().catch(() => ({})) : {};
    setSending(false);
    if (res?.ok) return setDone({ email: String(data.email) });
    setError(j.error || `Something went wrong. Email ${CONTACT}.`);
    if (res?.status === 409) {
      setSlot(null);
      load();
    }
  }

  if (done && slot != null) {
    return (
      <div className="border p-8 max-w-xl" style={border}>
        <p className="section-label" style={{ color: "var(--brass)" }}>Booked</p>
        <h2 className="text-2xl mb-3" style={{ color: "var(--text-primary)" }}>
          {fmt(slot, tz, { weekday: "long", month: "long", day: "numeric" })}, {fmt(slot, tz, { hour: "numeric", minute: "2-digit" })}
        </h2>
        <p className="text-sm leading-[1.7]" style={{ color: "var(--text-muted)" }}>
          A calendar invite with the Google Meet link is on its way to {done.email}. Need to change it? Use the invite, or email {CONTACT}.
        </p>
      </div>
    );
  }

  if (loadError) {
    return (
      <p className="text-sm" style={{ color: "var(--text-muted)" }}>
        Couldn&apos;t load times.{" "}
        <button onClick={load} className="underline">Try again</button> or email{" "}
        <a className="underline" href={`mailto:${CONTACT}`}>{CONTACT}</a>.
      </p>
    );
  }

  if (!slots) return <p className="text-sm" style={{ color: "var(--text-muted)" }}>Loading available times…</p>;

  if (!slots.length) {
    return (
      <p className="text-sm" style={{ color: "var(--text-muted)" }}>
        No open times right now. Email <a className="underline" href={`mailto:${CONTACT}`}>{CONTACT}</a> and we&apos;ll find one.
      </p>
    );
  }

  const days = [...byDay.keys()];
  const activeDay = day && byDay.has(day) ? day : days[0];

  return (
    <div className="grid gap-8 md:grid-cols-[1fr_1fr] max-w-4xl">
      {/* min-w-0: lets the day strip scroll instead of widening the column */}
      <div className="min-w-0">
        <p className="section-label">1. Pick a time</p>
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
          {days.map((k) => {
            const t = byDay.get(k)![0];
            const on = k === activeDay;
            return (
              <button
                key={k}
                onClick={() => { setDay(k); setSlot(null); }}
                className="shrink-0 border px-3 py-2 text-center text-sm"
                style={{ ...border, background: on ? "var(--accent-color)" : "white", color: on ? "#fff" : "var(--text-primary)" }}
              >
                <span className="block text-xs opacity-80">{fmt(t, tz, { weekday: "short" })}</span>
                {fmt(t, tz, { month: "short", day: "numeric" })}
              </button>
            );
          })}
        </div>
        <div className="grid grid-cols-3 gap-2 mb-4">
          {byDay.get(activeDay)!.map((s) => (
            <button
              key={s}
              onClick={() => setSlot(s)}
              className="border py-2 text-sm"
              style={{ ...border, background: s === slot ? "var(--accent-color)" : "white", color: s === slot ? "#fff" : "var(--text-primary)" }}
            >
              {fmt(s, tz, { hour: "numeric", minute: "2-digit" })}
            </button>
          ))}
        </div>
        <label className="text-xs block" style={{ color: "var(--text-muted)" }}>
          Times shown in
          <select value={tz} onChange={(e) => setTz(e.target.value)} className="ml-2 border px-2 py-1 bg-white" style={border}>
            {zones.map((z) => <option key={z} value={z}>{z}</option>)}
          </select>
        </label>
      </div>

      <form onSubmit={submit} className="flex flex-col gap-3">
        <p className="section-label">2. Tell us about you</p>
        <input name="name" required maxLength={100} placeholder="Your name" className={field} style={border} />
        <input name="email" type="email" required maxLength={200} placeholder="Work email" className={field} style={border} />
        <input name="company" required maxLength={150} placeholder="Company" className={field} style={border} />
        <input name="website" maxLength={200} placeholder="Website (optional)" className={field} style={border} />
        <textarea name="about" required maxLength={2000} rows={4} placeholder="What do you sell, and to whom?" className={field} style={border} />
        {/* Honeypot: hidden from people, filled by bots */}
        <input name="fax" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        {error && <p className="text-sm" style={{ color: "#b42318" }}>{error}</p>}
        <button type="submit" disabled={slot == null || sending} className="btn-primary disabled:opacity-50">
          {sending ? "Booking…" : slot == null ? "Pick a time first" : `Book ${fmt(slot, tz, { weekday: "short", hour: "numeric", minute: "2-digit" })}`}
        </button>
      </form>
    </div>
  );
}
