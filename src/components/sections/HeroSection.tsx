"use client";

import { motion } from "framer-motion";
import { BOOKING_URL, KEY_METRICS, GUARANTEE_TEXT } from "@/lib/content";
import { ArrowRight } from "lucide-react";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

export default function HeroSection() {
  return (
    <section
      className="section relative overflow-hidden flex flex-col items-center text-center"
      style={{ background: "var(--bg-primary)" }}
    >
      <div className="relative z-[2] w-full max-w-4xl mx-auto flex flex-col items-center pt-8 md:pt-16">
        <motion.div {...rise(0)} className="mb-8 inline-flex items-center gap-3">
          <span className="h-px w-8" style={{ background: "var(--brass)" }} />
          <span className="section-label !mb-0" style={{ color: "var(--brass)" }}>
            Outbound for B2B firms selling $5k+ deals
          </span>
          <span className="h-px w-8" style={{ background: "var(--brass)" }} />
        </motion.div>

        <motion.h1
          {...rise(0.1)}
          className="text-[clamp(2.4rem,6.5vw,4.5rem)] leading-[1.04] tracking-[-0.02em] mb-6"
          style={{ color: "var(--text-primary)" }}
        >
          We build the outbound system that puts qualified buyers on your calendar.{" "}
          <em className="italic" style={{ color: "var(--accent-color)", fontFamily: "inherit" }}>
            Every week.
          </em>
        </motion.h1>

        <motion.p
          {...rise(0.2)}
          className="text-base md:text-[1.125rem] max-w-2xl mb-10 leading-[1.7]"
          style={{ color: "var(--text-muted)" }}
        >
          Target list, offer, sending infrastructure, copy and reply handling, run end to end
          across cold email and LinkedIn. You only show up to the calls.
        </motion.p>

        <motion.div {...rise(0.3)} className="flex flex-col items-center gap-3 mb-14 md:mb-20">
          <a href={BOOKING_URL} className="btn-primary inline-flex items-center gap-2">
            Apply to work with us
            <ArrowRight className="w-4 h-4" />
          </a>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            {GUARANTEE_TEXT}
          </p>
        </motion.div>

        <motion.div
          {...rise(0.4)}
          className="w-full grid grid-cols-1 md:grid-cols-3 border-t border-b"
          style={{ borderColor: "var(--border-default)" }}
        >
          {KEY_METRICS.map((metric, i) => (
            <div
              key={i}
              className="flex flex-col items-center py-6 px-6 md:border-l first:border-l-0"
              style={{ borderColor: "var(--border-default)" }}
            >
              <span
                className="text-4xl md:text-5xl mb-1"
                style={{ color: "var(--accent-color)", fontFamily: "var(--font-serif), Georgia, serif" }}
              >
                {metric.value}
              </span>
              <span className="section-label !mb-0">{metric.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
