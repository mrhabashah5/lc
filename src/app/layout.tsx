import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  creator: site.name,
  publisher: site.name,
  category: "Business services",
  keywords: [
    "WPS services UAE",
    "WPS services Dubai",
    "WPS salary processing",
    "WPS file preparation",
    "SIF file preparation",
    "WPS registration UAE",
    "MOHRE WPS",
    "WPS fines UAE",
    "Wage Protection System UAE",
    "payroll support UAE",
    "salary processing Dubai",
  ],
  alternates: { canonical: "/", languages: { "en-AE": "/", "x-default": "/" } },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.NEXT_PUBLIC_YANDEX_SITE_VERIFICATION ? { yandex: process.env.NEXT_PUBLIC_YANDEX_SITE_VERIFICATION } : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } }
      : {}),
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_AE",
    title: site.title,
    description: site.description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  // Tells search engines the business is in Dubai, UAE.
  other: { "geo.region": "AE-DU", "geo.placename": "Dubai" },
};

export const viewport: Viewport = { themeColor: "#0f1730" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AE" className={`${montserrat.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
