"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";

export const dayKey = (t: number, tz: string) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(t);
export const fmt = (t: number, tz: string, o: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { timeZone: tz, ...o }).format(t);
export const timeOf = (t: number, tz: string) => fmt(t, tz, { hour: "numeric", minute: "2-digit" });
export const longDate = (t: number, tz: string) => fmt(t, tz, { weekday: "long", month: "long", day: "numeric" });

const line = { borderColor: "var(--border-default)" };
const muted = { color: "var(--text-muted)" };

/** Day strip plus time chips. Shared by the booking page and the reschedule page. */
export function SlotPicker({ slots, tz, onTz, onPick }: { slots: number[]; tz: string; onTz: (z: string) => void; onPick: (s: number) => void }) {
  const reduce = useReducedMotion();
  const [day, setDay] = useState<string | null>(null);

  const byDay = useMemo(() => {
    const m = new Map<string, number[]>();
    for (const s of slots) {
      const k = dayKey(s, tz);
      m.set(k, [...(m.get(k) ?? []), s]);
    }
    return m;
  }, [slots, tz]);

  const zones = useMemo(() => {
    try {
      const all = (Intl as unknown as { supportedValuesOf: (k: string) => string[] }).supportedValuesOf("timeZone");
      return all.includes(tz) ? all : [tz, ...all];
    } catch {
      return [tz];
    }
  }, [tz]);

  const days = [...byDay.keys()];
  const active = day && byDay.has(day) ? day : days[0];

  return (
    <div>
      <div className="-mx-1 mb-5 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none]" role="tablist" aria-label="Choose a day">
        {days.map((k, i) => {
          const t = byDay.get(k)![0];
          const on = k === active;
          return (
            <motion.button
              key={k}
              role="tab"
              aria-selected={on}
              onClick={() => setDay(k)}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i, 10) * 0.03, duration: 0.3 }}
              whileHover={reduce ? undefined : { y: -2 }}
              whileTap={reduce ? undefined : { scale: 0.97 }}
              className="relative flex min-w-[68px] shrink-0 flex-col items-center border px-3 py-2.5"
              style={{ borderColor: on ? "var(--accent-color)" : "var(--border-default)", background: "#fff", color: on ? "#fff" : "var(--text-primary)" }}
            >
              {on && (
                <motion.span
                  layoutId="day-active"
                  className="absolute inset-0"
                  style={{ background: "var(--accent-color)" }}
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative text-[11px] uppercase tracking-wider opacity-75">{fmt(t, tz, { weekday: "short" })}</span>
              <span className="relative text-xl leading-tight" style={{ fontFamily: "var(--font-serif), Georgia, serif" }}>{fmt(t, tz, { day: "numeric" })}</span>
              <span className="relative text-[11px] opacity-75">{fmt(t, tz, { month: "short" })}</span>
            </motion.button>
          );
        })}
      </div>

      <div key={active} className="grid grid-cols-3 gap-2 sm:grid-cols-4" role="list">
        {(byDay.get(active) ?? []).map((s, i) => (
          <motion.button
            key={s}
            role="listitem"
            onClick={() => onPick(s)}
            initial={reduce ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.025, duration: 0.25 }}
            whileHover={reduce ? undefined : { y: -2, borderColor: "#1b2a5e" }}
            whileTap={reduce ? undefined : { scale: 0.96 }}
            className="border bg-white py-3 text-sm"
            style={line}
          >
            {timeOf(s, tz)}
          </motion.button>
        ))}
      </div>

      <label className="mt-6 block text-xs" style={muted}>
        Times shown in
        <select value={tz} onChange={(e) => onTz(e.target.value)} className="ml-2 max-w-[60%] border bg-white px-2 py-1" style={line}>
          {zones.map((z) => <option key={z} value={z}>{z.replace(/_/g, " ")}</option>)}
        </select>
      </label>
    </div>
  );
}

export function SlotSkeleton() {
  return (
    <div aria-label="Loading times">
      <div className="mb-5 flex gap-2">
        {Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-[72px] w-[68px] animate-pulse" style={{ background: "var(--bg-surface)" }} />)}
      </div>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => <div key={i} className="h-11 animate-pulse" style={{ background: "var(--bg-surface)" }} />)}
      </div>
    </div>
  );
}
