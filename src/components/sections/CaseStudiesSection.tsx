"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CASE_STUDIES } from "@/lib/case-studies";

export default function CaseStudiesSection() {
  return (
    <section id="case-studies" className="section">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="mb-10 text-center"
      >
        <p className="section-label">Case Studies</p>
        <h2
          className="text-[30px] md:text-[44px] leading-[1.08] tracking-[-0.02em]"
          style={{ color: "var(--text-primary)" }}
        >
          Systems we&apos;ve shipped
        </h2>
        <p className="mt-3 text-sm" style={{ color: "var(--text-muted)" }}>
          Real engagements. Client names withheld.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 grid-bordered">
        {CASE_STUDIES.map((study, i) => (
          <motion.div
            key={study.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="grid-cell"
          >
            <Link href={`/work/${study.id}`} className="group flex h-full flex-col gap-4">
              <span className="section-label !mb-0" style={{ color: "var(--brass)" }}>
                {study.industry}
              </span>
              <h3
                className="text-2xl leading-tight"
                style={{ color: "var(--text-primary)", fontFamily: "var(--font-serif), Georgia, serif" }}
              >
                {study.metric}
              </h3>
              <p className="text-sm leading-[1.7] flex-grow" style={{ color: "var(--text-muted)" }}>
                {study.description}
              </p>
              <span className="mono-link inline-flex items-center gap-2 group-hover:text-[var(--accent-color)]">
                {study.company}
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
