import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://shariqbhat.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Shariq Mushtaq Bhat — Commercial Professional, Transitioning into Luxury Hospitality",
  description:
    "Shariq Mushtaq Bhat is a commercial leader and relationship builder with a proven record in B2B/B2C growth, now bringing that discipline to luxury hospitality.",
  keywords: [
    "Shariq Mushtaq Bhat",
    "Business Development",
    "Luxury Hospitality",
    "Relationship Management",
    "Commercial Strategy",
  ],
  openGraph: {
    title: "Shariq Mushtaq Bhat — Commercial Professional, Transitioning into Luxury Hospitality",
    description:
      "A commercial leader and relationship builder bringing proven B2B/B2C growth discipline to luxury hospitality.",
    url: siteUrl,
    siteName: "Shariq Mushtaq Bhat",
    images: [{ url: "/images/portrait-formal.jpg", width: 1826, height: 3108 }],
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shariq Mushtaq Bhat",
    description: "Commercial Professional, Transitioning into Luxury Hospitality.",
    images: ["/images/portrait-formal.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
