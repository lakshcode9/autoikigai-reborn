import { BOOKING_URL, KEY_METRICS, GUARANTEE_TEXT } from "@/lib/content";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      className="section relative overflow-hidden flex flex-col items-center text-center md:!pt-16 md:!pb-20"
      style={{ background: "var(--bg-primary)" }}
    >
      <div className="relative z-[2] w-full max-w-4xl mx-auto flex flex-col items-center">
        <div style={{ animationDelay: "0s" }} className="hero-rise mb-8 inline-flex items-center gap-3">
          <span className="h-px w-8" style={{ background: "var(--brass)" }} />
          <span className="section-label !mb-0" style={{ color: "var(--brass)" }}>
            Outbound GTM for B2B SaaS and tech teams
          </span>
          <span className="h-px w-8" style={{ background: "var(--brass)" }} />
        </div>

        <h1
          className="hero-rise text-[clamp(2.4rem,6.5vw,4.5rem)] leading-[1.04] tracking-[-0.02em] mb-6"
          style={{ animationDelay: "0.1s", color: "var(--text-primary)" }}
        >
          We build and run the outbound engine that puts qualified demos on your calendar.{" "}
          <em className="italic" style={{ color: "var(--accent-color)", fontFamily: "inherit" }}>
            No SDR hires.
          </em>
        </h1>

        <p
          className="hero-rise text-base md:text-[1.125rem] max-w-2xl mb-10 leading-[1.7]"
          style={{ animationDelay: "0.2s", color: "var(--text-muted)" }}
        >
          We pick the accounts, set up separate sending domains, write the email and LinkedIn
          sequences, and answer the replies. Your team takes the calls.
        </p>

        <div style={{ animationDelay: "0.3s" }} className="hero-rise flex flex-col items-center gap-3 mb-10 md:mb-14">
          <a href={BOOKING_URL} className="btn-primary inline-flex items-center gap-2">
            Apply to work with us
            <ArrowRight className="w-4 h-4" />
          </a>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            {GUARANTEE_TEXT}
          </p>
        </div>

        <div
          className="hero-rise w-full grid grid-cols-1 md:grid-cols-3 border-t border-b"
          style={{ animationDelay: "0.4s", borderColor: "var(--border-default)" }}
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
        </div>
      </div>
    </section>
  );
}
