import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import { wedding } from "@/config/wedding";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
});

// Set by Vercel; link previews need the full address of the picture.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(productionHost ? `https://${productionHost}` : "http://localhost:3000"),
  title: "Адильхан & Диана — Той 21 наурыз 2027",
  description: "Адильхан мен Диананың тойына шақырылдыңыз — 2027 жылдың 21 наурызы.",
  openGraph: {
    title: "Адильхан & Диана — Той",
    description: "21 наурыз 2027 · Сіз шақырылдыңыз",
    type: "website",
    images: [{ ...wedding.shareImage, alt: "Адильхан & Диана, 21.03.2027" }],
  },
  twitter: { card: "summary_large_image" },
  other: { google: "notranslate" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="kk"
      translate="no"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${montserrat.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
