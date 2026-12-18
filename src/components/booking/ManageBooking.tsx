"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { SlotPicker, SlotSkeleton, longDate, timeOf } from "./SlotPicker";

type View = { id: string; start: number; name: string; tz: string; meetUrl?: string; cancelled: boolean; past: boolean };
type Mode = "view" | "move" | "cancelled" | "moved";

const muted = { color: "var(--text-muted)" };
const line = { borderColor: "var(--border-default)" };
const serif = { fontFamily: "var(--font-serif), Georgia, serif" };

function Inner() {
  const params = useSearchParams();
  const id = params.get("id") || "";
  const t = params.get("t") || "";
  const [view, setView] = useState<View | null>(null);
  const [bad, setBad] = useState("");
  const [mode, setMode] = useState<Mode>("view");
  const [tz, setTz] = useState("UTC");
  const [slots, setSlots] = useState<number[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [confirmCancel, setConfirmCancel] = useState(false);

  useEffect(() => {
    fetch(`/api/booking/manage?id=${encodeURIComponent(id)}&t=${encodeURIComponent(t)}`, { cache: "no-store" })
      .then(async (r) => {
        if (!r.ok) return setBad((await r.json()).error || "Booking not found.");
        const v: View = await r.json();
        setTz(Intl.DateTimeFormat().resolvedOptions().timeZone || v.tz);
        setView(v);
      })
      .catch(() => setBad("Couldn't load this booking."));
  }, [id, t]);

  const loadSlots = () => {
    setSlots(null);
    fetch(`/api/booking/slots?exclude=${encodeURIComponent(id)}&t=${encodeURIComponent(t)}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((j) => setSlots(j.slots))
      .catch(() => setError("Couldn't load times. Email team@autoikigai.space."));
  };

  async function act(body: Record<string, unknown>) {
    setBusy(true);
    setError("");
    const res = await fetch("/api/booking/manage", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, t, ...body }),
    }).catch(() => null);
    const j = res ? await res.json().catch(() => ({})) : {};
    setBusy(false);
    if (res?.ok) {
      if (body.action === "cancel") setMode("cancelled");
      else { setView((v) => (v ? { ...v, start: Number(j.start) } : v)); setMode("moved"); }
      return;
    }
    setError(j.error || "Something went wrong. Email team@autoikigai.space.");
    if (res?.status === 409) loadSlots();
  }

  if (bad) return <p className="text-center text-[15px]" style={muted}>{bad} Email <a className="underline" href="mailto:team@autoikigai.space">team@autoikigai.space</a>.</p>;
  if (!view) return <SlotSkeleton />;
  if (view.cancelled || view.past) {
    return (
      <div className="text-center">
        <h2 className="mb-2 text-2xl">{view.cancelled ? "This call is cancelled" : "This call has already happened"}</h2>
        <Link href="/book-a-call" className="btn-primary mt-4">Book a new time</Link>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div key={mode} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
        {(mode === "cancelled" || mode === "moved") && (
          <div className="text-center">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center" style={{ background: "var(--accent-color)" }}><Check className="h-6 w-6 text-white" /></div>
            <h2 className="mb-2 text-2xl">{mode === "cancelled" ? "Call cancelled" : "Call moved"}</h2>
            {mode === "moved" ? (
              <p className="text-[15px]" style={muted}>New time: {longDate(view.start, tz)}, {timeOf(view.start, tz)}. A fresh invite and confirmation are on their way.</p>
            ) : (
              <><p className="mb-5 text-[15px]" style={muted}>No problem. The invite has been removed.</p><Link href="/book-a-call" className="btn-primary">Book a new time</Link></>
            )}
          </div>
        )}

        {mode === "view" && (
          <div>
            <p className="section-label" style={{ marginBottom: 12 }}>Your booking</p>
            <div className="mb-6 border-l-[3px] px-5 py-4" style={{ background: "var(--bg-elevated)", borderColor: "var(--brass)" }}>
              <div className="text-xl" style={serif}>{longDate(view.start, tz)}</div>
              <div className="text-sm" style={muted}>{timeOf(view.start, tz)} · 20 min · Google Meet</div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              {view.meetUrl && <a href={view.meetUrl} className="btn-primary">Join link</a>}
              <button className="btn-secondary" onClick={() => { setMode("move"); loadSlots(); }}>Move to another time</button>
            </div>
            <div className="mt-8 border-t pt-5 text-sm" style={line}>
              {!confirmCancel ? (
                <button onClick={() => setConfirmCancel(true)} className="underline underline-offset-4" style={muted}>Cancel this call</button>
              ) : (
                <div>
                  <p className="mb-3" style={muted}>Cancel the call for good?</p>
                  <button disabled={busy} onClick={() => act({ action: "cancel" })} className="btn-secondary mr-3">{busy ? "Cancelling…" : "Yes, cancel"}</button>
                  <button onClick={() => setConfirmCancel(false)} className="underline underline-offset-4" style={muted}>Keep it</button>
                </div>
              )}
            </div>
            {error && <p className="mt-4 text-sm" style={{ color: "#b42318" }}>{error}</p>}
          </div>
        )}

        {mode === "move" && (
          <div>
            <button onClick={() => setMode("view")} className="mb-4 text-sm underline underline-offset-4" style={muted}>Back</button>
            <h2 className="mb-5 text-2xl">Pick a new time</h2>
            {slots ? (
              <SlotPicker slots={slots} tz={tz} onTz={setTz} onPick={(s) => !busy && act({ action: "reschedule", start: s })} />
            ) : <SlotSkeleton />}
            {busy && <p className="mt-4 text-sm" style={muted}>Moving your call…</p>}
            {error && <p className="mt-4 text-sm" style={{ color: "#b42318" }}>{error}</p>}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

export function ManageBooking() {
  return (
    <div className="mx-auto w-full max-w-xl border bg-white p-6 shadow-[0_24px_60px_-24px_rgb(27_42_94/0.28)] sm:p-9" style={line}>
      <Suspense fallback={<SlotSkeleton />}><Inner /></Suspense>
    </div>
  );
}
