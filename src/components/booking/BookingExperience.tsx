"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, BookOpen, CalendarCheck, Check, Clock, Mail, Video } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CALL_OUTCOMES, HOST } from "@/lib/booking/config";
import { GUIDES } from "@/lib/guides";
import { Burst } from "./Burst";
import { SlotPicker, SlotSkeleton, longDate, timeOf } from "./SlotPicker";

type Step = "time" | "details" | "done";
const STEPS: { id: Step; label: string }[] = [
  { id: "time", label: "Pick a time" },
  { id: "details", label: "Your details" },
  { id: "done", label: "Booked" },
];

const muted = { color: "var(--text-muted)" };
const line = { borderColor: "var(--border-default)" };
const serif = { fontFamily: "var(--font-serif), Georgia, serif" };
const field =
  "w-full border bg-white px-4 py-3 text-[15px] outline-none transition focus:border-[var(--accent-color)] focus:ring-4 focus:ring-[rgb(27_42_94/0.08)]";

const NEXT = [
  { icon: CalendarCheck, t: "Pick a time", d: "Takes ten seconds." },
  { icon: Mail, t: "Instant confirmation", d: "Calendar invite and a short note from me." },
  { icon: BookOpen, t: "Free guides", d: "Three short reads to arrive prepared." },
  { icon: Video, t: "We talk for 20 minutes", d: "Reminders 24 hours, 10 hours and 1 hour before." },
];

export function BookingExperience() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState<Step>("time");
  const [dir, setDir] = useState(1);
  const [tz, setTz] = useState("UTC");
  const [slots, setSlots] = useState<number[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [slot, setSlot] = useState<number | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [manage, setManage] = useState<string | null>(null);

  // Prefetch on mount so times are ready before the visitor looks at the card.
  const fetchSlots = () =>
    fetch("/api/booking/slots", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((j) => {
        setTz(Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC");
        setSlots(j.slots);
      })
      .catch(() => setLoadError(true));
  const load = () => {
    setLoadError(false);
    return fetchSlots();
  };

  useEffect(() => {
    fetchSlots();
  }, []);

  const go = (to: Step) => {
    setDir(STEPS.findIndex((s) => s.id === to) >= STEPS.findIndex((s) => s.id === step) ? 1 : -1);
    setStep(to);
  };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (slot == null) return;
    setSending(true);
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch("/api/booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, start: slot, tz }),
    }).catch(() => null);
    const j = res ? await res.json().catch(() => ({})) : {};
    setSending(false);
    if (res?.ok) {
      setEmail(String(data.email));
      setManage(j.manage || null);
      return go("done");
    }
    setError(j.error || `Something went wrong. Email ${HOST.email}.`);
    if (res?.status === 409) {
      setSlot(null);
      load();
      go("time");
    }
  }

  const emailLink = (
    <a href={`mailto:${HOST.email}`} className="font-medium underline underline-offset-4" style={{ color: "var(--accent-color)" }}>
      {HOST.email}
    </a>
  );

  const stepIndex = STEPS.findIndex((s) => s.id === step);
  const slide = reduce ? {} : { initial: { opacity: 0, x: 24 * dir }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -24 * dir } };

  return (
    <div className="mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-y-0">
      {/* ───────── Left (top): the promise ───────── */}
      <div className="min-w-0 lg:col-start-1 lg:row-start-1 lg:pt-4">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="section-label" style={{ marginBottom: 16 }}
        >
          Discovery call · 20 minutes · Free
        </motion.p>
        <h1 className="mb-5 text-[clamp(2rem,5.2vw,3.25rem)] leading-[1.06] tracking-[-0.03em]" style={{ color: "var(--text-primary)" }}>
          {"A straight answer on whether outbound will work for you.".split(" ").map((w, i) => (
            <motion.span
              key={i} className="mr-[0.26em] inline-block"
              initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + i * 0.05, duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
            >
              {w}
            </motion.span>
          ))}
        </h1>
        <motion.p
          initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
          className="mb-9 max-w-xl text-[17px] leading-[1.7]" style={muted}
        >
          We look at your offer and who you sell to. You leave knowing what to do next, even if that is not working with us.
        </motion.p>

      </div>

      {/* ───────── Left (below): proof and what happens next ───────── */}
      <div className="min-w-0 lg:col-start-1 lg:row-start-2 lg:order-none order-3">
        <p className="section-label" style={{ marginBottom: 14 }}>You&apos;ll leave with</p>
        <ul className="mb-10 space-y-4">
          {CALL_OUTCOMES.map((o, i) => (
            <motion.li
              key={o.title} className="flex gap-4"
              initial={reduce ? false : { opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.85 + i * 0.12, duration: 0.45 }}
            >
              <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center" style={{ background: "var(--accent-color)" }}>
                <Check className="h-3.5 w-3.5 text-white" />
              </span>
              <span>
                <span className="block text-[17px]" style={{ ...serif, color: "var(--text-primary)" }}>{o.title}</span>
                <span className="block text-sm leading-[1.6]" style={muted}>{o.body}</span>
              </span>
            </motion.li>
          ))}
        </ul>

        <p className="section-label" style={{ marginBottom: 14 }}>What happens next</p>
        <ol className="relative mb-10 space-y-5 border-l pl-6" style={line}>
          {NEXT.map((n, i) => (
            <motion.li
              key={n.t} className="relative"
              initial={reduce ? false : { opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
            >
              <span className="absolute -left-[37px] top-0.5 flex h-6 w-6 items-center justify-center border bg-[var(--bg-primary)]" style={line}>
                <n.icon className="h-3.5 w-3.5" style={{ color: "var(--accent-color)" }} />
              </span>
              <span className="block text-[15px] font-medium" style={{ color: "var(--text-primary)" }}>{n.t}</span>
              <span className="block text-sm" style={muted}>{n.d}</span>
            </motion.li>
          ))}
        </ol>

        <div className="flex items-center gap-4 border p-4" style={{ ...line, background: "var(--bg-elevated)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/autoikigai-logo.png" alt="" width={48} height={48} />
          <div className="text-sm leading-[1.55]">
            <span className="block text-[15px] font-medium" style={{ color: "var(--text-primary)" }}>You&apos;ll talk to {HOST.full}, {HOST.role}</span>
            <span style={muted}>No sales team and no script. I read what you send before we speak.</span>
          </div>
        </div>
      </div>

      {/* ───────── Right: the booking card ───────── */}
      <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:sticky lg:top-6 lg:self-start">
        <div className="relative overflow-hidden border bg-white shadow-[0_1px_2px_rgb(20_23_31/0.04),0_24px_60px_-24px_rgb(27_42_94/0.28)]" style={line}>
          {/* progress */}
          <div className="flex border-b text-[11px] uppercase tracking-[0.12em]" style={{ ...line, fontFamily: "var(--font-geist-mono), monospace" }}>
            {STEPS.map((s, i) => (
              <div key={s.id} className="relative flex-1 px-3 py-3 text-center" style={{ color: i <= stepIndex ? "var(--accent-color)" : "var(--text-muted)" }}>
                {s.label}
                {i === stepIndex && (
                  <motion.span layoutId="step-line" className="absolute inset-x-0 bottom-[-1px] h-[2px]" style={{ background: "var(--brass)" }} />
                )}
              </div>
            ))}
          </div>

          <div className="p-6 sm:p-9">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={step} {...slide} transition={{ duration: 0.28, ease: "easeOut" }}>
                {step === "time" && (
                  <div>
                    <h2 className="mb-1 text-[28px] leading-tight" style={{ color: "var(--text-primary)" }}>Pick a time</h2>
                    <p className="mb-6 inline-flex items-center gap-1.5 text-sm" style={muted}>
                      <Clock className="h-4 w-4" /> 20 min · Google Meet · Free
                    </p>
                    {loadError ? (
                      <p className="text-sm" style={muted}>
                        Couldn&apos;t load times. <button onClick={load} className="underline">Try again</button> or email {emailLink}.
                      </p>
                    ) : !slots ? (
                      <SlotSkeleton />
                    ) : !slots.length ? (
                      <p className="text-sm" style={muted}>No open times right now. Email {emailLink} and we&apos;ll find one.</p>
                    ) : (
                      <SlotPicker slots={slots} tz={tz} onTz={setTz} onPick={(s) => { setSlot(s); go("details"); }} />
                    )}
                    {error && <p className="mt-4 text-sm" style={{ color: "#b42318" }} role="alert">{error}</p>}
                  </div>
                )}

                {step === "details" && slot != null && (
                  <form onSubmit={submit}>
                    <button type="button" onClick={() => go("time")} className="mb-5 inline-flex items-center gap-1.5 text-sm" style={muted}>
                      <ArrowLeft className="h-4 w-4" /> Change time
                    </button>
                    <motion.div
                      initial={reduce ? false : { scale: 0.97, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                      className="mb-6 flex items-center gap-3 border-l-[3px] px-4 py-3"
                      style={{ background: "var(--bg-elevated)", borderColor: "var(--brass)" }}
                    >
                      <CalendarCheck className="h-5 w-5 shrink-0" style={{ color: "var(--accent-color)" }} />
                      <div className="text-sm">
                        <div className="text-[15px] font-medium" style={{ color: "var(--text-primary)" }}>{longDate(slot, tz)}</div>
                        <div style={muted}>{timeOf(slot, tz)} · 20 min · Google Meet</div>
                      </div>
                    </motion.div>
                    <div className="flex flex-col gap-3">
                      <input name="name" required maxLength={100} placeholder="Your name" autoComplete="name" className={field} style={line} />
                      <input name="email" type="email" required maxLength={200} placeholder="Work email" autoComplete="email" className={field} style={line} />
                      <input name="company" required maxLength={150} placeholder="Company" autoComplete="organization" className={field} style={line} />
                      <input name="website" maxLength={200} placeholder="Website (optional)" autoComplete="url" inputMode="url" className={field} style={line} />
                      <div>
                        <textarea
                          name="about" rows={3} maxLength={2000} className={field} style={line}
                          placeholder="What do you sell, and to whom? (optional)"
                        />
                        <p className="mt-1.5 text-xs leading-[1.5]" style={muted}>
                          A line or two helps me prepare a sample first email for your company before we talk.
                        </p>
                      </div>
                      {/* Honeypot: hidden from people, filled by bots */}
                      <input name="fax" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                    </div>
                    {error && <p className="mt-4 text-sm" style={{ color: "#b42318" }} role="alert">{error}</p>}
                    <button type="submit" disabled={sending} className="btn-primary mt-6 w-full gap-2 disabled:opacity-60">
                      {sending ? "Booking…" : <>Confirm my call <ArrowRight className="h-4 w-4" /></>}
                    </button>
                    <p className="mt-4 text-center text-xs leading-[1.6]" style={muted}>
                      Free, no obligation. We only use your details to run this call.
                    </p>
                  </form>
                )}

                {step === "done" && slot != null && (
                  <div className="relative text-center">
                    <Burst />
                    <motion.div
                      initial={reduce ? false : { scale: 0 }} animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 16 }}
                      className="mx-auto mb-5 flex h-14 w-14 items-center justify-center" style={{ background: "var(--accent-color)" }}
                    >
                      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                        <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.25, duration: 0.4 }} />
                      </svg>
                    </motion.div>
                    <h2 className="mb-2 text-[30px]" style={{ color: "var(--text-primary)" }}>You&apos;re booked</h2>
                    <p className="text-[17px]" style={{ ...serif, color: "var(--text-primary)" }}>{longDate(slot, tz)}</p>
                    <p className="mb-5 text-sm" style={muted}>{timeOf(slot, tz)} · 20 min · Google Meet</p>
                    <p className="mb-7 text-sm leading-[1.7]" style={muted}>
                      A calendar invite and a note from me are on the way to <strong style={{ color: "var(--text-primary)" }}>{email}</strong>.
                      Can&apos;t find them? Check promotions or spam.
                    </p>

                    <div className="mb-6 border-t pt-6 text-left" style={line}>
                      <p className="section-label" style={{ marginBottom: 12 }}>Free while you wait</p>
                      <div className="space-y-2">
                        {GUIDES.map((g, i) => (
                          <motion.div key={g.slug} initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.1 }}>
                            <Link
                              href={`/guides/${g.slug}`} target="_blank"
                              className="group flex items-center justify-between gap-3 border p-3.5 transition hover:border-[var(--accent-color)]" style={line}
                            >
                              <span>
                                <span className="block text-[16px] leading-snug" style={{ ...serif, color: "var(--text-primary)" }}>{g.title}</span>
                                <span className="block text-xs" style={muted}>{g.minutes} min read</span>
                              </span>
                              <ArrowRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-1" style={{ color: "var(--accent-color)" }} />
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <p className="text-sm leading-[1.7]" style={muted}>
                      <strong style={{ color: "var(--text-primary)" }}>One thing that helps:</strong> reply to my email with one line on what you sell and to whom.
                    </p>
                    {manage && (
                      <p className="mt-4 text-xs" style={muted}>
                        Plans changed? <a href={manage} className="underline underline-offset-4">Move or cancel</a>
                      </p>
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        {step !== "done" && (
          <p className="mt-4 text-center text-xs" style={muted}>Prefer email? {emailLink}</p>
        )}
      </div>
    </div>
  );
}
