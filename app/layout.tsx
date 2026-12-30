import type { Metadata } from "next";
import { Noto_Sans_Display, Instrument_Serif } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { LangProvider } from "@/components/i18n/Lang";
import PageTransition from "@/components/PageTransition";
import { SITE_URL } from "@/lib/site";

// Fuente definida Real Group (2026-12-28): Noto Sans Display,
// Black titulares / Medium cuerpo / SemiBold CTA.
const inter = Noto_Sans_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Real Group Entertainment — 360 Marketing Agency in Miami",
    template: "%s — Real Group Entertainment",
  },
  description:
    "Real Group Entertainment is a 360 marketing agency in Miami: branding, content, websites, ads, customer care and follow-up in English and Spanish.",
  keywords: [
    "Real Group Entertainment",
    "Creative Agency Miami",
    "Video Production",
    "Graphic Design",
    "Web Development",
    "Photography",
    "EVOLUSA",
    "BELONG",
    "Creative Director",
    "Brand Strategist",
    "Marketing Specialist",
    "Multidisciplinary Designer",
    "Brand Identity Designer Miami",
    "Packaging Design",
    "Editorial Design",
    "Mauricio Yepes",
  ],
  authors: [{ name: "Mauricio Yepes" }],
  creator: "Mauricio Yepes",
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Real Group Entertainment — 360 Marketing Agency in Miami",
    description:
      "360 marketing agency in Miami: branding, content, websites, ads, customer care and follow-up ES/EN.",
    siteName: "Real Group Entertainment",
    images: [
      {
        url: "/images/rge-og.png",
        width: 1200,
        height: 630,
        alt: "Real Group Entertainment by Mauricio Yepes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Real Group Entertainment — 360 Marketing Agency in Miami",
    description:
      "360 marketing agency in Miami: branding, content, websites, ads, customer care and follow-up ES/EN.",
    images: ["/images/rge-og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Real Group Entertainment",
      url: SITE_URL,
      logo: `${SITE_URL}/brand/rge/rge-mark-white.png`,
      founder: { "@id": `${SITE_URL}/#person` },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Miami",
        addressRegion: "FL",
        addressCountry: "US",
      },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Mauricio Yepes",
      jobTitle: "Creative Director",
      url: `${SITE_URL}/about`,
      image: `${SITE_URL}/images/mauricio.png`,
      worksFor: { "@id": `${SITE_URL}/#organization` },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Miami",
        addressRegion: "FL",
        addressCountry: "US",
      },
      sameAs: [
        "https://www.linkedin.com/in/mauricio-yepes-lotero/",
        "https://www.behance.net/mauricioyepes01",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${instrument.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-gold focus:text-ink focus:px-4 focus:py-2 focus:rounded"
        >
          Skip to content
        </a>
        <div className="grain-overlay" aria-hidden="true" />
        <LangProvider>
        <MotionConfig reducedMotion="user">
          <Nav />
          <PageTransition>
            <main id="main-content">{children}</main>
          </PageTransition>
          <Footer />
        </MotionConfig>
        </LangProvider>
        {/* Vercel serves the analytics script only on its own deployments. */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
