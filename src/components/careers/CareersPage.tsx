"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Wrench,
  FlaskConical,
  Rocket,
  BookOpen,
  ShieldCheck,
  Mail,
  FileText,
  Flag,
  Send,
  MessageSquare,
  ClipboardCheck,
  BadgeCheck,
  Hammer,
} from "lucide-react";

/** Standalone intern portal. Override per environment with NEXT_PUBLIC_PORTAL_URL. */
const PORTAL_URL = process.env.NEXT_PUBLIC_PORTAL_URL || "https://portal.autoikigai.space";
const APPLY_EMAIL = "info@autoikigai.space";

const MONO = "var(--font-geist-mono), ui-monospace, SFMono-Regular, monospace";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const MAIL_SUBJECT = "Applied AI Engineer — Applicant Name";
const MAIL_BODY = [
  "Hi Autoikigai team,",
  "",
  "I would like to apply for the Applied AI Engineer role.",
  "",
  "CV: (attach or link)",
  "GitHub: ",
  "Portfolio: ",
  "",
  "Something I have built that I am proud of:",
  "",
].join("\n");
const AI_ENGINEER_MAILTO = `mailto:${APPLY_EMAIL}?subject=${encodeURIComponent(MAIL_SUBJECT)}&body=${encodeURIComponent(MAIL_BODY)}`;

const VALUES = [
  { icon: Compass, title: "Curiosity", body: "Ask why it works. Then ask why it breaks." },
  { icon: Wrench, title: "Independent problem-solving", body: "Get unstuck without waiting to be told how." },
  { icon: FlaskConical, title: "Technical experimentation", body: "Try the idea. Measure it. Keep what holds up." },
  { icon: Rocket, title: "Practical execution", body: "A working rough version beats a perfect plan." },
  { icon: BookOpen, title: "Learning through building", body: "The fastest teacher is a thing that does not run yet." },
  { icon: ShieldCheck, title: "Ownership", body: "If you ship it, you understand it and you stand behind it." },
];

const BUILD_LAB_INCLUDES = [
  { icon: FileText, label: "A project brief" },
  { icon: Hammer, label: "Starter resources" },
  { icon: Flag, label: "Defined milestones" },
  { icon: Send, label: "Submission instructions" },
  { icon: MessageSquare, label: "Constructive feedback" },
  { icon: ClipboardCheck, label: "A final project evaluation" },
  { icon: BadgeCheck, label: "A verifiable certificate on successful completion" },
];

const STEPS = [
  { n: "01", title: "Explore", body: "Discover open opportunities and the internship programme." },
  { n: "02", title: "Build", body: "Join the portal, work through milestones and develop your project." },
  { n: "03", title: "Ship", body: "Submit your work, receive feedback and earn recognition for successful completion." },
];

const BUILD_LOG = [
  { day: "D01", text: "brief.md received · fictional deep-tech co.", state: "done" },
  { day: "D03", text: "dataset parsed · ICP drafted", state: "done" },
  { day: "D06", text: "llm.summarise() → structured signals", state: "done" },
  { day: "D10", text: "ui shipped · inputs validated", state: "active" },
  { day: "D14", text: "demo + README → review", state: "next" },
] as const;

function SectionHeader({ label, title, sub }: { label: string; title: string; sub?: string }) {
  return (
    <motion.div {...fadeUp()} className="mb-12">
      <p className="section-label">{label}</p>
      <h2
        className="text-[26px] md:text-[38px] leading-[1.08] tracking-[-0.03em] font-medium max-w-2xl"
        style={{ color: "var(--text-primary)" }}
      >
        {title}
      </h2>
      {sub && (
        <p className="mt-4 max-w-xl text-[15px] md:text-[16px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
          {sub}
        </p>
      )}
    </motion.div>
  );
}

function StatusPill({ label = "Open" }: { label?: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2 py-0.5"
      style={{ fontFamily: MONO, fontSize: "0.6875rem", color: "#11733f", background: "#e8f5ee", border: "1px solid #c6e7d4" }}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: "#1f9d5a" }} />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full" style={{ background: "#1f9d5a" }} />
      </span>
      {label}
    </span>
  );
}

function BulletList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="mb-3 text-[0.6875rem] uppercase tracking-[0.1em]" style={{ fontFamily: MONO, color: "var(--text-muted)" }}>
        {title}
      </p>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-[0.875rem] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            <span aria-hidden className="mt-[9px] h-[5px] w-[5px] shrink-0" style={{ background: "var(--accent-color)" }} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Hero visual: a quiet build log, the 14 days in five lines */
function BuildLog() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="w-full"
      style={{ border: "1px dashed var(--border-default)", background: "var(--bg-primary)" }}
      aria-hidden
    >
      <div
        className="flex items-center justify-between px-4 py-2.5"
        style={{
          borderBottom: "1px dashed var(--border-default)",
          background: "var(--bg-elevated)",
          fontFamily: MONO,
          fontSize: "0.6875rem",
          color: "var(--text-muted)",
        }}
      >
        <span>build-lab / research-assistant</span>
        <span style={{ color: "var(--accent-color)" }}>● live</span>
      </div>
      <div className="px-4 py-4 space-y-3" style={{ fontFamily: MONO, fontSize: "0.75rem" }}>
        {BUILD_LOG.map((line, i) => (
          <motion.div
            key={line.day}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: 0.5 + i * 0.12 }}
            className="flex items-center gap-3"
          >
            <span style={{ color: "var(--text-muted)" }}>{line.day}</span>
            <span
              className="h-2 w-2 shrink-0"
              style={{
                background: line.state === "next" ? "transparent" : "var(--accent-color)",
                border: "1px solid var(--accent-color)",
                opacity: line.state === "done" ? 0.45 : 1,
              }}
            />
            <span className="truncate" style={{ color: line.state === "next" ? "var(--text-muted)" : "var(--text-primary)" }}>
              {line.text}
            </span>
            {line.state === "active" && (
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1.1, repeat: Infinity }}
                className="ml-auto h-3.5 w-[7px] shrink-0"
                style={{ background: "var(--accent-color)" }}
              />
            )}
          </motion.div>
        ))}
      </div>
      <div className="px-4 pb-4">
        <div className="h-[3px] w-full" style={{ background: "var(--bg-surface)" }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "71%" }}
            transition={{ duration: 1.4, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="h-full"
            style={{ background: "var(--accent-color)" }}
          />
        </div>
        <div className="mt-2 flex justify-between" style={{ fontFamily: MONO, fontSize: "0.625rem", color: "var(--text-muted)" }}>
          <span>milestone 4 / 5</span>
          <span>day 10 of 14</span>
        </div>
      </div>
    </motion.div>
  );
}

function RoleHeader({ n }: { n: string }) {
  return (
    <div
      className="flex items-center justify-between px-6 py-3"
      style={{ borderBottom: "1px dashed var(--border-default)", background: "var(--bg-elevated)" }}
    >
      <span style={{ fontFamily: MONO, fontSize: "0.6875rem", color: "var(--text-muted)", letterSpacing: "0.1em" }}>ROLE {n}</span>
      <StatusPill />
    </div>
  );
}

const CARD = { border: "1px dashed var(--border-default)" } as const;
const H3 = "text-[24px] md:text-[28px] font-medium tracking-[-0.02em]";
const LABEL = "mb-3 text-[0.6875rem] uppercase tracking-[0.1em]";

export default function CareersPage() {
  return (
    <main>
      {/* 1 Hero */}
      <section className="section relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              "linear-gradient(var(--border-default) 1px, transparent 1px), linear-gradient(90deg, var(--border-default) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse 70% 80% at 85% 40%, #000 10%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 80% at 85% 40%, #000 10%, transparent 70%)",
          }}
        />
        <div className="relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <motion.p {...fadeUp()} className="section-label">
              Careers at Autoikigai
            </motion.p>
            <motion.h1
              {...fadeUp(0.08)}
              className="text-[40px] md:text-[64px] leading-[1.02] tracking-[-0.04em] font-medium"
              style={{ color: "var(--text-primary)" }}
            >
              Less theory.
              <br />
              <span style={{ color: "var(--accent-color)" }}>More things that work.</span>
            </motion.h1>
            <motion.p
              {...fadeUp(0.16)}
              className="mt-6 max-w-xl text-[16px] md:text-[18px] leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              We build systems that turn complex technology into real-world outcomes. Come experiment, solve problems, and
              ship something useful.
            </motion.p>
            <motion.div {...fadeUp(0.24)} className="mt-9 flex flex-wrap gap-3">
              <a href="#roles" className="btn-primary gap-2">
                Explore Opportunities <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#build-lab" className="btn-secondary gap-2">
                Discover the Build Lab
              </a>
            </motion.div>
          </div>
          <BuildLog />
        </div>
      </section>

      {/* 2 Philosophy */}
      <section id="philosophy" className="section">
        <SectionHeader
          label="Philosophy"
          title="Build things that matter."
          sub="We care less about where you studied and more about what you do when something does not work. Here is what we look for."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 grid-bordered">
          {VALUES.map((v, i) => (
            <motion.div key={v.title} {...fadeUp(i * 0.05)} className="grid-cell">
              <v.icon className="mb-5 h-5 w-5" style={{ color: "var(--accent-color)" }} strokeWidth={1.5} />
              <h3 className="text-[17px] font-medium tracking-[-0.01em]" style={{ color: "var(--text-primary)" }}>
                {v.title}
              </h3>
              <p className="mt-1.5 text-[0.875rem] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {v.body}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3 Open roles */}
      <section id="roles" className="section">
        <SectionHeader label="Open roles" title="Two ways in." />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <motion.article {...fadeUp()} className="flex flex-col" style={CARD}>
            <RoleHeader n="01" />
            <div className="flex flex-1 flex-col gap-6 p-6">
              <div>
                <h3 className={H3} style={{ color: "var(--text-primary)" }}>
                  Applied AI Engineer
                </h3>
                <p className="mt-2 text-[16px]" style={{ color: "var(--accent-color)" }}>
                  Build intelligent systems that actually do things.
                </p>
                <p className="mt-3 text-[0.875rem] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  We are looking for someone interested in taking AI beyond chat interfaces and developing practical systems
                  that solve real-world problems.
                </p>
              </div>
              <BulletList
                title="What you will do"
                items={[
                  "Build LLM-powered applications and agents.",
                  "Develop AI automation workflows.",
                  "Work with APIs, databases and external services.",
                  "Experiment with retrieval and research systems.",
                  "Evaluate and improve AI system reliability.",
                  "Turn prototypes into working applications.",
                ]}
              />
              <BulletList
                title="What we look for"
                items={[
                  "Interest in applied AI and software engineering.",
                  "Familiarity with Python or JavaScript.",
                  "Understanding of APIs and modern development tools.",
                  "Experience experimenting with LLMs is beneficial.",
                  "A willingness to learn, debug and build independently.",
                ]}
              />
              <div className="mt-auto pt-5" style={{ borderTop: "1px dashed var(--border-default)" }}>
                <p className="mb-4 text-[0.8125rem] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  Email <span style={{ fontFamily: MONO, color: "var(--text-primary)" }}>{APPLY_EMAIL}</span> with the subject{" "}
                  <span style={{ fontFamily: MONO, color: "var(--text-primary)" }}>Applied AI Engineer — Your Name</span>. Include
                  your CV, GitHub and portfolio.
                </p>
                <a href={AI_ENGINEER_MAILTO} className="btn-primary gap-2">
                  <Mail className="h-4 w-4" /> Apply by email
                </a>
              </div>
            </div>
          </motion.article>

          <motion.article {...fadeUp(0.08)} className="flex flex-col" style={CARD}>
            <RoleHeader n="02" />
            <div className="flex flex-1 flex-col gap-6 p-6">
              <div>
                <h3 className={H3} style={{ color: "var(--text-primary)" }}>
                  Internship Program
                </h3>
                <p className="mt-2 text-[16px]" style={{ color: "var(--accent-color)" }}>
                  Don&apos;t just learn about technology. Build something with it.
                </p>
                <p className="mt-3 text-[0.875rem] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  Interns work on practical engineering challenges with real constraints and real feedback, not slide decks.
                </p>
              </div>
              <div>
                <p className={LABEL} style={{ fontFamily: MONO, color: "var(--text-muted)" }}>
                  Areas you can explore
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {["Applied AI", "Software development", "Automation", "Research", "Data processing", "Intelligent systems"].map((a) => (
                    <span key={a} className="code-tag">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-5" style={{ background: "var(--bg-elevated)", border: "1px solid var(--border-default)" }}>
                <p className="mb-1.5 text-[0.6875rem] uppercase tracking-[0.1em]" style={{ fontFamily: MONO, color: "var(--accent-color)" }}>
                  Optional · 14-Day Build Lab
                </p>
                <p className="text-[0.875rem] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  Selected interns and eligible participants can enrol in a structured two-week project sprint, complete
                  milestones and submit their work for review.
                </p>
              </div>
              <div className="mt-auto flex flex-wrap gap-3 pt-5" style={{ borderTop: "1px dashed var(--border-default)" }}>
                <a href="#build-lab" className="btn-primary gap-2">
                  Explore Internship Program <ArrowRight className="h-4 w-4" />
                </a>
                <a href={PORTAL_URL} className="btn-secondary gap-2" target="_blank" rel="noopener noreferrer">
                  Intern portal <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* 4 Build Lab */}
      <section id="build-lab" className="section">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader
              label="The 14-Day Build Lab"
              title="Fourteen days. One challenge. Something real."
              sub="Participants work through a defined, practical engineering project over two weeks: brief, milestones, submissions, review. The first challenge: build an AI research assistant."
            />
            <motion.div {...fadeUp(0.1)} className="flex flex-wrap gap-3">
              <a href={PORTAL_URL} className="btn-primary gap-2" target="_blank" rel="noopener noreferrer">
                Join the Build Lab portal <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
            <motion.p {...fadeUp(0.15)} className="mt-6 max-w-md text-[0.8125rem] leading-relaxed" style={{ color: "var(--text-muted)" }}>
              The Build Lab is optional. Registering opens a portal account; enrolment is reviewed, and a certificate is issued
              only after every milestone has been submitted, reviewed and approved.
            </motion.p>
          </div>
          <motion.div {...fadeUp(0.1)} style={CARD}>
            <div
              className="px-6 py-3"
              style={{
                borderBottom: "1px dashed var(--border-default)",
                background: "var(--bg-elevated)",
                fontFamily: MONO,
                fontSize: "0.6875rem",
                color: "var(--text-muted)",
                letterSpacing: "0.1em",
              }}
            >
              WHAT YOU RECEIVE
            </div>
            <ul>
              {BUILD_LAB_INCLUDES.map((item, i) => (
                <li
                  key={item.label}
                  className="flex items-center gap-4 px-6 py-4"
                  style={{ borderTop: i ? "1px dashed var(--border-default)" : undefined }}
                >
                  <span style={{ fontFamily: MONO, fontSize: "0.6875rem", color: "var(--text-muted)" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <item.icon className="h-4 w-4 shrink-0" style={{ color: "var(--accent-color)" }} strokeWidth={1.6} />
                  <span className="text-[0.9375rem]" style={{ color: "var(--text-primary)" }}>
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* 5 How it works */}
      <section id="how" className="section">
        <SectionHeader label="How it works" title="Explore. Build. Ship." />
        <div className="grid grid-cols-1 md:grid-cols-3 grid-bordered">
          {STEPS.map((s, i) => (
            <motion.div key={s.n} {...fadeUp(i * 0.08)} className="grid-cell">
              <span className="step-number text-[0.8125rem]">{s.n}</span>
              <h3 className="mt-6 text-[22px] font-medium tracking-[-0.02em]" style={{ color: "var(--text-primary)" }}>
                {s.title}
              </h3>
              <p className="mt-2 text-[0.875rem] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {s.body}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6 Closing CTA */}
      <section className="section text-center">
        <motion.h2
          {...fadeUp()}
          className="mx-auto max-w-2xl text-[30px] md:text-[48px] leading-[1.05] tracking-[-0.035em] font-medium"
          style={{ color: "var(--text-primary)" }}
        >
          Your next thing starts here.
        </motion.h2>
        <motion.div {...fadeUp(0.1)} className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#roles" className="btn-primary gap-2">
            View Open Roles <ArrowRight className="h-4 w-4" />
          </a>
          <a href="#build-lab" className="btn-secondary">
            Explore the Build Lab
          </a>
        </motion.div>
      </section>
    </main>
  );
}
