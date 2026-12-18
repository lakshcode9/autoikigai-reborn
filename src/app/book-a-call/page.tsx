import type { Metadata } from "next";
import { BookingExperience } from "@/components/booking/BookingExperience";

const siteUrl = "https://autoikigai.space";

export const metadata: Metadata = {
  title: "Book a Free Discovery Call",
  description:
    "Book a free 20-minute call with Autoikigai. We look at your offer and who you sell to, then tell you straight whether outbound will work for you.",
  alternates: {
    canonical: `${siteUrl}/book-a-call`,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${siteUrl}/book-a-call`,
    siteName: "Autoikigai",
    title: "Book a Free Discovery Call | Autoikigai",
    description:
      "Tell us your ICP and offer. We will say whether outbound fits. Done-for-you outbound GTM for B2B SaaS.",
    images: [
      {
        url: `${siteUrl}/og-book-a-call.png`,
        width: 1200,
        height: 630,
        alt: "Book a free discovery call with Autoikigai",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Free Discovery Call | Autoikigai",
    description:
      "Tell us your ICP and offer. We will say whether outbound fits. Done-for-you outbound GTM for B2B SaaS.",
    images: [`${siteUrl}/og-book-a-call.png`],
  },
};

export default function BookACallPage() {
  return (
    <section className="section" style={{ borderBottom: "none", minHeight: "calc(100vh - 120px)" }}>
      <BookingExperience />
    </section>
  );
}
