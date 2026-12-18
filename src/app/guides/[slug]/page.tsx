import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES, guideBySlug } from "@/lib/guides";

const siteUrl = "https://autoikigai.space";

export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = guideBySlug((await params).slug);
  if (!g) return {};
  const url = `${siteUrl}/guides/${g.slug}`;
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title: g.title, description: g.description, siteName: "Autoikigai", images: [{ url: "https://autoikigai.space/og-image.png" }] },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = guideBySlug((await params).slug);
  if (!g) notFound();
  const url = `${siteUrl}/guides/${g.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.description,
    dateModified: g.updated,
    datePublished: g.updated,
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: "Autoikigai", url: siteUrl },
    publisher: { "@type": "Organization", name: "Autoikigai", url: siteUrl },
  };
  return (
    <article className="section" style={{ borderBottom: "none" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mx-auto max-w-2xl">
        <Link href="/guides" className="section-label" style={{ display: "inline-block" }}>← Free guides</Link>
        <h1 className="mb-3 text-[clamp(2rem,5vw,3rem)] leading-[1.08] tracking-[-0.03em]">{g.title}</h1>
        <p className="mb-10 text-sm" style={{ color: "var(--text-muted)" }}>{g.minutes} min read · Updated {g.updated}</p>
        {g.sections.map((s) => (
          <section key={s.h} className="mb-9">
            <h2 className="mb-3 text-[24px] leading-snug">{s.h}</h2>
            {s.p?.map((t) => <p key={t} className="mb-4 text-[17px] leading-[1.75]" style={{ color: "var(--text-secondary)" }}>{t}</p>)}
            {s.list && (
              <ul className="list-disc space-y-2 pl-5 text-[17px] leading-[1.7]" style={{ color: "var(--text-secondary)" }}>
                {s.list.map((t) => <li key={t}>{t}</li>)}
              </ul>
            )}
          </section>
        ))}
        <div className="mt-12 border p-7" style={{ borderColor: "var(--border-default)", background: "var(--bg-elevated)" }}>
          <h2 className="mb-2 text-[24px]">Want a second pair of eyes on yours?</h2>
          <p className="mb-5 text-[15px] leading-[1.7]" style={{ color: "var(--text-muted)" }}>
            Book a free 20-minute call. We look at your offer and who you sell to, and tell you straight whether outbound will work.
          </p>
          <Link href="/book-a-call" className="btn-primary">Book a free call</Link>
        </div>
      </div>
    </article>
  );
}
