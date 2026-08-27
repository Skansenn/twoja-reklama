import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { siteConfig } from "@/config/site";

import "./globals.css";

/**
 * Jeden krój dla całej strony (nagłówki + tekst), ale wystawiony jako dwie
 * zmienne CSS. Dzięki temu podmiana kroju nagłówków to jedna linijka tutaj,
 * bez ruszania `font-heading` w komponentach.
 */
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const interHeading = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter-heading",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} ${siteConfig.city} — banery, szyldy, kasetony i montaż`,
    template: `%s | ${siteConfig.name} ${siteConfig.city}`,
  },
  description: siteConfig.description,
  keywords: [
    "reklama Radom",
    "banery Radom",
    "szyldy Radom",
    "kasetony reklamowe",
    "litery 3D",
    "oklejanie pojazdów Radom",
    "druk wielkoformatowy Radom",
  ],
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: `${siteConfig.name} ${siteConfig.city}`,
    title: `${siteConfig.name} ${siteConfig.city} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className={`${inter.variable} ${interHeading.variable}`}>
      <body>{children}</body>
    </html>
  );
}
