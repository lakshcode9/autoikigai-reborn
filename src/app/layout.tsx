// Self-hosted: next/font/google broke Vercel builds when Google served query-string font URLs (Next 16.1 Turbopack bug)
import localFont from "next/font/local";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnnouncementBanner } from "@/components/layout/AnnouncementBanner";
import { LenisProvider } from "@/components/layout/LenisProvider";
import type { Metadata } from "next";

const ibmPlex = localFont({
  src: "./fonts/plex-sans.woff2",
  variable: "--font-ibm-plex",
  weight: "400 700",
  display: "swap",
});

const newsreader = localFont({
  src: [
    { path: "./fonts/newsreader.woff2", weight: "400 600", style: "normal" },
    { path: "./fonts/newsreader-italic.woff2", weight: "400 600", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
});

const siteUrl = "https://autoikigai.space";
const siteName = "Autoikigai";
const siteTitle = "Autoikigai | Outbound GTM for B2B SaaS";
const siteDescription =
  "We build and run outbound for B2B SaaS and tech teams: target accounts, sending setup, sequences, and replies. Qualified demos, no SDR hires.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  keywords: [
    "outbound GTM",
    "B2B SaaS outbound",
    "B2B lead generation",
    "cold email agency",
    "outbound sales",
    "sales meetings",
    "SDR alternative",
    "LinkedIn outbound",
    "lead generation agency",
    "B2B SaaS leads",
    "done for you outbound",
    "cold email infrastructure",
    "outbound agency",
    "qualified meetings",
  ],
  authors: [{ name: "Autoikigai", url: siteUrl }],
  creator: "Autoikigai",
  publisher: "Autoikigai",
  icons: {
    icon: "/logo.svg",
    apple: "/apple-icon.png",
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName,
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Autoikigai: qualified demos on your calendar. No SDR hires.",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [`${siteUrl}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "theme-color": "#1b2a5e",
    "apple-mobile-web-app-title": "Autoikigai",
  },
};

// JSON-LD Structured Data
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Autoikigai",
  url: siteUrl,
  logo: `${siteUrl}/logo.svg`,
  description: "Outbound GTM agency for B2B SaaS and tech teams. We build and run cold email and LinkedIn outbound that books qualified demos.",
  foundingDate: "2026",
  sameAs: [
    "https://www.linkedin.com/company/autoikigai",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    url: `${siteUrl}/book-a-call`,
    availableLanguage: "English",
  },
  areaServed: {
    "@type": "Country",
    name: "United States",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Outbound GTM for B2B SaaS",
  provider: {
    "@type": "Organization",
    name: "Autoikigai",
    url: siteUrl,
  },
  description:
    "Done-for-you outbound for B2B SaaS and tech teams: account selection, sending infrastructure, email and LinkedIn sequences, and reply handling that books qualified demos.",
  serviceType: "Outbound GTM & B2B Lead Generation",
  areaServed: {
    "@type": "Country",
    name: "United States",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${ibmPlex.variable} ${newsreader.variable} ${GeistMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(serviceSchema),
          }}
        />
        <script
          id="vtag-ai-js"
          async
          src="https://r2.leadsy.ai/tag.js"
          data-pid="JRVFohjeXUOygsKT"
          data-version="062024"
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <LenisProvider>
          <div className="page">
            <div className="frame">
              <AnnouncementBanner />
              <Navbar />
              <div className="flex-grow">{children}</div>
              <Footer />
            </div>
          </div>
        </LenisProvider>
      </body>
    </html>
  );
}
