import type { Metadata } from "next";
import Link from "next/link";
import { GUIDES } from "@/lib/guides";

const siteUrl = "https://autoikigai.space";

export const metadata: Metadata = {
  title: "Free Outbound Guides for B2B SaaS Founders",
  description:
    "Free, practical guides on cold email, deliverability and getting outbound ready, written for B2B SaaS and tech founders.",
  alternates: { canonical: `${siteUrl}/guides` },
  openGraph: { url: `${siteUrl}/guides`, images: [{ url: `${siteUrl}/og-image.png` }] },
};

export default function GuidesPage() {
  return (
    <section className="section" style={{ borderBottom: "none" }}>
      <div className="mx-auto max-w-3xl">
        <p className="section-label">Free guides</p>
        <h1 className="mb-4 text-[clamp(2rem,5vw,3rem)] leading-[1.08] tracking-[-0.03em]">Outbound, explained plainly</h1>
        <p className="mb-10 text-[17px] leading-[1.7]" style={{ color: "var(--text-muted)" }}>
          Short guides for founders getting started with outbound. No signup needed.
        </p>
        <div className="border-t" style={{ borderColor: "var(--border-default)" }}>
          {GUIDES.map((g) => (
            <Link key={g.slug} href={`/guides/${g.slug}`} className="group block border-b py-7" style={{ borderColor: "var(--border-default)" }}>
              <h2 className="mb-1 text-[24px] leading-snug transition group-hover:text-[var(--accent-color)]">{g.title}</h2>
              <p className="text-[15px]" style={{ color: "var(--text-muted)" }}>{g.blurb} <span style={{ color: "var(--brass)" }}>{g.minutes} min read</span></p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
