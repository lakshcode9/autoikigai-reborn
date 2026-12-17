"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Calendar, Check, Clock, Mail } from "lucide-react";

const CONTACT = "team@autoikigai.space";

const dayKey = (t: number, tz: string) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(t);
const fmt = (t: number, tz: string, o: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { timeZone: tz, ...o }).format(t);
const time = (t: number, tz: string) => fmt(t, tz, { hour: "numeric", minute: "2-digit" });
const longDate = (t: number, tz: string) => fmt(t, tz, { weekday: "long", month: "long", day: "numeric" });

const muted = { color: "var(--text-muted)" };
const line = { borderColor: "var(--border-default)" };
const input =
  "w-full rounded-xl border bg-white px-4 py-3 text-[15px] outline-none transition focus:border-[var(--accent-color)] focus:ring-4 focus:ring-[rgb(27_42_94/0.08)]";

type Step = "choose" | "time" | "details" | "done";

export function BookingWidget() {
  const [step, setStep] = useState<Step>("choose");
  const [tz, setTz] = useState("UTC");
  const [slots, setSlots] = useState<number[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<number | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [bookedEmail, setBookedEmail] = useState("");

  const load = () => {
    setLoadError(false);
    fetch("/api/booking/slots", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((j) => setSlots(j.slots))
      .catch(() => setLoadError(true));
  };

  // Prefetch on mount so times are ready by the time the visitor clicks "Book a call".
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

  const days = [...byDay.keys()];
  const activeDay = day && byDay.has(day) ? day : days[0];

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
    if (res?.ok) {
      setBookedEmail(String(data.email));
      return setStep("done");
    }
    setError(j.error || `Something went wrong. Email ${CONTACT}.`);
    if (res?.status === 409) {
      setSlot(null);
      load();
      setStep("time");
    }
  }

  const emailLink = (
    <a href={`mailto:${CONTACT}`} className="font-medium underline underline-offset-4" style={{ color: "var(--accent-color)" }}>
      {CONTACT}
    </a>
  );

  const back = (to: Step) => (
    <button onClick={() => setStep(to)} className="mb-6 inline-flex items-center gap-1.5 text-sm" style={muted}>
      <ArrowLeft className="h-4 w-4" /> Back
    </button>
  );

  return (
    <div
      className="mx-auto w-full max-w-2xl rounded-3xl border bg-white/70 p-6 shadow-[0_1px_2px_rgb(20_23_31/0.04),0_12px_40px_-12px_rgb(20_23_31/0.12)] sm:p-10"
      style={line}
    >
      <div key={step} className="booking-step">
        {step === "choose" && (
          <div className="text-center">
            <p className="mb-8 text-[15px] leading-[1.7]" style={muted}>
              20 minutes. We look at your offer and who you sell to, then tell you straight whether outbound will work for you.
            </p>
            <button onClick={() => setStep("time")} className="btn-primary inline-flex w-full items-center justify-center gap-2 sm:w-auto sm:px-10">
              <Calendar className="h-4 w-4" /> Book a call <ArrowRight className="h-4 w-4" />
            </button>
            <div className="my-8 flex items-center gap-4 text-xs uppercase tracking-[0.18em]" style={muted}>
              <span className="h-px flex-1" style={{ background: "var(--border-default)" }} /> or
              <span className="h-px flex-1" style={{ background: "var(--border-default)" }} />
            </div>
            <p className="inline-flex flex-wrap items-center justify-center gap-2 text-[15px]" style={muted}>
              <Mail className="h-4 w-4" /> Email us directly: {emailLink}
            </p>
          </div>
        )}

        {step === "time" && (
          <div>
            {back("choose")}
            <h2 className="mb-1 text-2xl" style={{ color: "var(--text-primary)" }}>Pick a time</h2>
            <p className="mb-6 inline-flex items-center gap-1.5 text-sm" style={muted}>
              <Clock className="h-4 w-4" /> 20 min · Google Meet
            </p>

            {loadError ? (
              <p className="text-sm" style={muted}>
                Couldn&apos;t load times. <button onClick={load} className="underline">Try again</button> or email {emailLink}.
              </p>
            ) : !slots ? (
              <div className="grid grid-cols-3 gap-2" aria-label="Loading times">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} className="h-11 animate-pulse rounded-xl" style={{ background: "var(--bg-surface)" }} />
                ))}
              </div>
            ) : !slots.length ? (
              <p className="text-sm" style={muted}>No open times right now. Email {emailLink} and we&apos;ll find one.</p>
            ) : (
              <>
                <div className="-mx-1 mb-5 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none]">
                  {days.map((k) => {
                    const t = byDay.get(k)![0];
                    const on = k === activeDay;
                    return (
                      <button
                        key={k}
                        onClick={() => { setDay(k); setSlot(null); }}
                        className="flex min-w-[64px] shrink-0 flex-col items-center rounded-2xl border px-3 py-2.5 transition"
                        style={{
                          background: on ? "var(--accent-color)" : "white",
                          color: on ? "#fff" : "var(--text-primary)",
                          borderColor: on ? "var(--accent-color)" : "var(--border-default)",
                        }}
                      >
                        <span className="text-[11px] uppercase tracking-wider opacity-75">{fmt(t, tz, { weekday: "short" })}</span>
                        <span className="text-lg leading-tight">{fmt(t, tz, { day: "numeric" })}</span>
                        <span className="text-[11px] opacity-75">{fmt(t, tz, { month: "short" })}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {byDay.get(activeDay)!.map((s) => (
                    <button
                      key={s}
                      onClick={() => { setSlot(s); setStep("details"); }}
                      className="rounded-xl border bg-white py-3 text-sm transition hover:border-[var(--accent-color)] hover:text-[var(--accent-color)]"
                      style={line}
                    >
                      {time(s, tz)}
                    </button>
                  ))}
                </div>
                <label className="mt-6 block text-xs" style={muted}>
                  Times in
                  <select value={tz} onChange={(e) => setTz(e.target.value)} className="ml-2 max-w-[60%] rounded-lg border bg-white px-2 py-1" style={line}>
                    {zones.map((z) => <option key={z} value={z}>{z.replace(/_/g, " ")}</option>)}
                  </select>
                </label>
              </>
            )}
            {error && <p className="mt-4 text-sm" style={{ color: "#b42318" }}>{error}</p>}
          </div>
        )}

        {step === "details" && slot != null && (
          <form onSubmit={submit}>
            {back("time")}
            <div className="mb-6 flex items-center gap-3 rounded-2xl px-4 py-3" style={{ background: "var(--bg-elevated)" }}>
              <Calendar className="h-5 w-5 shrink-0" style={{ color: "var(--accent-color)" }} />
              <div className="text-sm">
                <div style={{ color: "var(--text-primary)" }}>{longDate(slot, tz)}</div>
                <div style={muted}>{time(slot, tz)} · 20 min · Google Meet</div>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <input name="name" required maxLength={100} placeholder="Name" autoComplete="name" className={input} style={line} />
              <input name="company" required maxLength={150} placeholder="Company" autoComplete="organization" className={input} style={line} />
              <input name="email" type="email" required maxLength={200} placeholder="Work email" autoComplete="email" className={input} style={line} />
              {/* Honeypot: hidden from people, filled by bots */}
              <input name="fax" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            </div>
            {error && <p className="mt-4 text-sm" style={{ color: "#b42318" }}>{error}</p>}
            <button type="submit" disabled={sending} className="btn-primary mt-6 w-full disabled:opacity-60">
              {sending ? "Booking…" : "Confirm booking"}
            </button>
            <p className="mt-4 text-center text-xs" style={muted}>Or email us directly: {emailLink}</p>
          </form>
        )}

        {step === "done" && slot != null && (
          <div className="py-4 text-center">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full" style={{ background: "var(--accent-color)" }}>
              <Check className="h-6 w-6 text-white" />
            </div>
            <h2 className="mb-2 text-2xl" style={{ color: "var(--text-primary)" }}>You&apos;re booked</h2>
            <p className="mb-1 text-[15px]" style={{ color: "var(--text-primary)" }}>
              {longDate(slot, tz)}, {time(slot, tz)}
            </p>
            <p className="text-sm leading-[1.7]" style={muted}>
              The invite with the Google Meet link is on its way to {bookedEmail}.
              <br />
              Need to change it? Use the invite, or email {emailLink}.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
