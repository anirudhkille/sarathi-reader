import type { Metadata, Viewport } from "next";
import { Inter, Literata, Noto_Serif_Devanagari } from "next/font/google";
import { Providers } from "@/components/providers";
import { PwaRegister } from "@/components/pwa-register";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const literata = Literata({
  subsets: ["latin"],
  variable: "--font-literata",
  display: "swap",
});

const devanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "600"],
  variable: "--font-devanagari",
  display: "swap",
  preload: false,
});

import { paperPalette } from "@/lib/palette";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sarathi Reader",
    template: "%s · Sarathi",
  },
  description:
    "Read the Bhagavad Gita, Ashtavakra Gita, Hanuman Chalisa and Ramcharitmanas with Sanskrit or Awadhi text, transliteration, translations and word meanings.",
  applicationName: "Sarathi",
  authors: [{ name: "Anirudh Kille", url: "https://www.anirudhkille.com/" }],
  creator: "Anirudh Kille",
  publisher: "Anirudh Kille",
  category: "books",
  keywords: [
    "Bhagavad Gita",
    "Ashtavakra Gita",
    "Hanuman Chalisa",
    "Ramcharitmanas",
    "Sanskrit",
    "Awadhi",
    "scripture reader",
    "reading",
  ],
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "YVOV12qqhJ2yZXp3RRA6HHk-_YDMHPn4Hvyq7b4JBAM",
  },
  appleWebApp: {
    capable: true,
    title: "Sarathi",
    statusBarStyle: "default",
  },
  openGraph: {
    type: "website",
    siteName: "Sarathi",
    title: "Sarathi Reader",
    description:
      "Read four Sanskrit and Awadhi texts with transliteration, translations and word meanings.",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sarathi Reader",
    description:
      "Read four Sanskrit and Awadhi texts with transliteration, translations and word meanings.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: paperPalette.background },
    { media: "(prefers-color-scheme: dark)", color: paperPalette.backgroundDark },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${literata.variable} ${devanagari.variable}`}
    >
      <body className="relative isolate flex min-h-svh flex-col">
        <a
          href="#main-content"
          className="bg-primary text-primary-foreground fixed top-3 left-3 z-[100] -translate-y-20 rounded-md px-4 py-2 text-sm font-medium shadow-lg transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Providers>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <Toaster position="bottom-right" closeButton richColors />
          <PwaRegister />
        </Providers>
      </body>
    </html>
  );
}
