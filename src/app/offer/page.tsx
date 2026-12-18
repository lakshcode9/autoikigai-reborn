"use client";

import React from "react";
import { ArrowRight, Check } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { BOOKING_URL } from "@/lib/content";

const MONO =
  "var(--font-geist-mono), ui-monospace, SFMono-Regular, monospace";

const DIFFS = [
  {
    title: "Transparent",
    desc: "A shared Slack channel and a live view of what is sent, who replied and what we are changing. No black box.",
  },
  {
    title: "Fast to start",
    desc: "Sending domains, mailboxes, verified lists and deliverability monitoring are already built and running for us.",
  },
  {
    title: "Human-approved",
    desc: "AI does the research, drafting and monitoring. A person reviews every message before it goes out.",
  },
  {
    title: "Focused",
    desc: "Outbound only, for B2B SaaS and tech teams. We do one thing well.",
  },
];

const INCLUDED = [
  "A targeted list of accounts and decision makers, researched and verified",
  "Outbound emails written for your market and reviewed by a person, not templates",
  "Sending domains, mailboxes and deliverability handled for you",
  "Replies sorted and handed over, meetings booked on your calendar",
  "A short weekly report: sent, replies, meetings, and what we changed",
];

const STEPS = [
  { n: "01", t: "Free call", d: "20 minutes. We look at your offer and who you sell to, and tell you straight whether outbound will work for you." },
  { n: "02", t: "Setup", d: "We agree who qualifies as a good meeting, build your target list and write the first emails for your approval." },
  { n: "03", t: "Launch", d: "Sending starts with a human approving every message. You watch it live in a shared Slack channel." },
  { n: "04", t: "Meetings", d: "Replies are sorted and handed to you. Qualified meetings land on your calendar." },
];

export default function OfferPage() {
  return (
    <main>
      {/* HERO */}
      <section className="section flex flex-col justify-center min-h-[55vh]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="section-label mb-4">The Offer</p>
          <h1
            className="text-[clamp(2.25rem,7.5vw,3rem)] md:text-[40px] lg:text-[48px] leading-[1.08] tracking-[-0.04em] font-medium mb-6"
            style={{ color: "var(--text-primary)" }}
          >
            An AI-run outbound team{" "}
            <span className="text-accent">you can see into.</span>
          </h1>
          <p
            className="text-[0.9375rem] md:text-[1.0625rem] leading-[1.7] max-w-xl mb-4"
            style={{ color: "var(--text-secondary)" }}
          >
            We build and run outbound for B2B SaaS and tech teams. A person
            approves every message, and you get qualified meetings on your
            calendar.
          </p>
          <p
            className="text-[0.75rem] mb-8"
            style={{ color: "var(--text-muted)", fontFamily: MONO }}
          >
            For teams of 10 to 200 in the US and UK where the founder or sales
            head still owns pipeline.
          </p>
          <a href={BOOKING_URL} className="btn-primary">
            Book a free call
            <ArrowRight className="w-4 h-4 ml-2" />
          </a>
        </motion.div>
      </section>

      {/* WHY US */}
      <section className="section" style={{ background: "var(--bg-elevated)" }}>
        <p className="section-label">Why us</p>
        <h2
          className="text-[clamp(1.75rem,5vw,2.5rem)] leading-[1.08] tracking-[-0.04em] font-medium mb-10"
          style={{ color: "var(--text-primary)" }}
        >
          What makes this different
        </h2>
        <div className="grid-bordered grid grid-cols-1 md:grid-cols-2">
          {DIFFS.map((d, i) => (
            <motion.div
              key={d.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              viewport={{ once: true }}
              className="grid-cell"
            >
              <h3
                className="text-lg font-medium mb-2"
                style={{ color: "var(--text-primary)" }}
              >
                {d.title}
              </h3>
              <p
                className="text-[0.8125rem] leading-[1.7]"
                style={{ color: "var(--text-secondary)" }}
              >
                {d.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section className="section">
        <p className="section-label">What you get</p>
        <h2
          className="text-[clamp(1.75rem,5vw,2.5rem)] leading-[1.08] tracking-[-0.04em] font-medium mb-8"
          style={{ color: "var(--text-primary)" }}
        >
          Everything between a target list and a booked meeting
        </h2>
        <ul className="max-w-2xl space-y-4">
          {INCLUDED.map((t) => (
            <li key={t} className="flex gap-3">
              <Check
                className="w-4 h-4 mt-1 shrink-0"
                style={{ color: "var(--accent-color)" }}
              />
              <span
                className="text-[0.9375rem] leading-[1.6]"
                style={{ color: "var(--text-secondary)" }}
              >
                {t}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* HOW IT WORKS */}
      <section className="section" style={{ background: "var(--bg-elevated)" }}>
        <p className="section-label">How it works</p>
        <div className="grid-bordered grid grid-cols-1 md:grid-cols-4 mt-6">
          {STEPS.map((s) => (
            <div key={s.n} className="grid-cell min-h-[180px]">
              <span className="step-number text-2xl block mb-4">{s.n}</span>
              <h3
                className="text-lg font-medium mb-2"
                style={{ color: "var(--text-primary)" }}
              >
                {s.t}
              </h3>
              <p
                className="text-[0.8125rem] leading-[1.7]"
                style={{ color: "var(--text-secondary)" }}
              >
                {s.d}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="section">
        <p className="section-label">Pricing</p>
        <h2
          className="text-[clamp(1.75rem,5vw,2.5rem)] leading-[1.08] tracking-[-0.04em] font-medium mb-10"
          style={{ color: "var(--text-primary)" }}
        >
          Simple. Month to month.
        </h2>
        <div className="grid-bordered grid grid-cols-1 md:grid-cols-2 max-w-4xl">
          <div className="grid-cell">
            <p className="section-label" style={{ marginBottom: 8 }}>
              Founding pilot
            </p>
            <p
              className="text-4xl font-medium tracking-[-0.03em] mb-1"
              style={{ color: "var(--text-primary)" }}
            >
              $1,000
            </p>
            <p
              className="text-[0.75rem] mb-4"
              style={{ color: "var(--text-muted)", fontFamily: MONO }}
            >
              first 30 days
            </p>
            <p
              className="text-[0.8125rem] leading-[1.7]"
              style={{ color: "var(--text-secondary)" }}
            >
              Full setup plus your first month of sending. Limited to 3
              founding clients, who agree to a short case study or testimonial
              if results are good.
            </p>
          </div>
          <div className="grid-cell">
            <p className="section-label" style={{ marginBottom: 8 }}>
              Monthly
            </p>
            <p
              className="text-4xl font-medium tracking-[-0.03em] mb-1"
              style={{ color: "var(--text-primary)" }}
            >
              $2,000
            </p>
            <p
              className="text-[0.75rem] mb-4"
              style={{ color: "var(--text-muted)", fontFamily: MONO }}
            >
              per month after the pilot
            </p>
            <p
              className="text-[0.8125rem] leading-[1.7]"
              style={{ color: "var(--text-secondary)" }}
            >
              We keep running your outbound. Cancel any time, no long
              contract.
            </p>
          </div>
        </div>
        <p
          className="text-[0.75rem] mt-4 max-w-4xl"
          style={{ color: "var(--text-muted)", fontFamily: MONO }}
        >
          Paid by bank transfer against an invoice.
        </p>
      </section>

      {/* GUARANTEE */}
      <section className="section" style={{ background: "var(--accent-color)" }}>
        <div className="max-w-2xl">
          <p className="section-label" style={{ color: "rgba(255,255,255,0.6)" }}>
            Guarantee
          </p>
          <h2
            className="text-[clamp(1.75rem,5vw,2.5rem)] leading-[1.08] tracking-[-0.04em] font-medium mb-6"
            style={{ color: "#fff" }}
          >
            We work until you get meetings.
          </h2>
          <div
            className="p-6 md:p-8 mb-4"
            style={{
              border: "1px solid rgba(255,255,255,0.3)",
              background: "rgba(255,255,255,0.1)",
            }}
          >
            <p
              className="text-[0.9375rem] md:text-[1.125rem] leading-[1.6] font-medium"
              style={{ color: "#fff" }}
            >
              If we have not booked 2 qualified meetings within 45 days of
              launch,{" "}
              <span style={{ textDecoration: "underline" }}>
                we keep working for free until we do.
              </span>
            </p>
          </div>
          <p
            className="text-[0.8125rem] leading-[1.7]"
            style={{ color: "rgba(255,255,255,0.75)" }}
          >
            &ldquo;Qualified&rdquo; is agreed in writing before launch: the
            right title, the right company size, a real conversation. The
            guarantee assumes you approve the target list and answer prospect
            replies within 48 hours.
          </p>
        </div>
      </section>

      {/* HONEST NOTE + CTA */}
      <section className="section" style={{ borderBottom: "none" }}>
        <div className="max-w-2xl">
          <h2
            className="text-[clamp(1.75rem,5vw,2.5rem)] leading-[1.08] tracking-[-0.04em] font-medium mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            An honest note
          </h2>
          <p
            className="text-[0.9375rem] leading-[1.7] mb-8"
            style={{ color: "var(--text-secondary)" }}
          >
            We are new in B2B SaaS outbound and have no case studies here yet.
            That is why this is a founding offer: a well-run, transparent
            process and a guarantee, priced low so our first clients become our
            proof. Want to see how we think first? Read the{" "}
            <Link href="/guides" className="underline">
              free guides
            </Link>
            .
          </p>
          <a href={BOOKING_URL} className="btn-primary">
            Book a free call
            <ArrowRight className="w-4 h-4 ml-2" />
          </a>
        </div>
      </section>
    </main>
  );
}
