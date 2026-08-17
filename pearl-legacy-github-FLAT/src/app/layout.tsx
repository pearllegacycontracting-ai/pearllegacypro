import type { Metadata } from "next";
import { Playfair_Display, Cinzel, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingCallButton from "@/components/ui/FloatingCallButton";
import { siteConfig } from "@/data/site";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
  weight: ["500", "600"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Pearl Legacy | General Contracting & Home Renovations in the GTA",
    template: "%s | Pearl Legacy",
  },
  description:
    "Pearl Legacy is a Toronto-based general contracting and home renovation company serving the GTA. Kitchens, bathrooms, basements, additions, and full home renovations built with craftsmanship and trust.",
  keywords: [
    "general contractor GTA",
    "home renovations GTA",
    "home renovation contractor Toronto",
    "kitchen renovations Toronto",
    "bathroom renovations GTA",
    "basement renovations Toronto",
    "home additions GTA",
    "garden suites GTA",
    "finish carpentry GTA",
    "decks and fences GTA",
  ],
  openGraph: {
    title: "Pearl Legacy | General Contracting & Home Renovations in the GTA",
    description:
      "Premium general contracting and home renovations serving Toronto and the GTA. Built to last. Built as a legacy.",
    url: siteConfig.url,
    siteName: "Pearl Legacy",
    locale: "en_CA",
    type: "website",
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: "Pearl Legacy",
    description:
      "General contracting and home renovation company serving Toronto and the Greater Toronto Area.",
    areaServed: "Greater Toronto Area",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Toronto",
      addressRegion: "ON",
      addressCountry: "CA",
    },
    telephone: siteConfig.phone,
    email: siteConfig.email,
    url: siteConfig.url,
    slogan: "Built to Last. Built as a Legacy.",
  };

  return (
    <html lang="en" className={`${playfair.variable} ${cinzel.variable} ${manrope.variable}`}>
      <body className="font-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingCallButton />
      </body>
    </html>
  );
}
