import type { Metadata, Viewport } from "next";
import { Sora, Cairo, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "next-themes";
import { I18nProvider } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { PLAY_STORE_URL, SITE_URL, siteUrl } from "@/lib/store";

const sora = Sora({
  variable: "--font-latin",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const cairo = Cairo({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const notoJp = Noto_Sans_JP({
  variable: "--font-japanese",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Smart Study Companion — Your whole study life, in one calm app",
  description:
    "Plan your study day, focus deeply, and track real progress — fully offline. Tasks, focus timer, SM-2 flashcards, grades and analytics in 8 languages. No account, no tracking.",
  keywords: [
    "study planner", "focus timer", "flashcards", "SM-2", "offline", "student app",
    "study companion", "pomodoro", "grade tracker", "timetable",
  ],
  authors: [{ name: "Smart Study Companion" }],
  alternates: { canonical: SITE_URL },
  icons: {
    icon: [
      { url: asset("/icons/favicon-32.png"), sizes: "32x32", type: "image/png" },
      { url: asset("/icons/favicon-64.png"), sizes: "64x64", type: "image/png" },
    ],
    apple: asset("/icons/appstore-1024.png"),
  },
  openGraph: {
    title: "Smart Study Companion",
    description:
      "Your whole study life, in one calm app — tasks, focus, flashcards, grades. Fully offline, 8 languages.",
    type: "website",
    siteName: "Smart Study Companion",
    url: SITE_URL,
    images: [{ url: siteUrl("/screenshots/en/hero.jpg"), width: 1080, height: 1920, alt: "Smart Study Companion" }],
  },
  twitter: {
    card: "summary",
    title: "Smart Study Companion",
    description: "Your whole study life, in one calm app — fully offline, 8 languages.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0F766E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${sora.variable} ${cairo.variable} ${notoJp.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MobileApplication",
              name: "Smart Study Companion",
              applicationCategory: "EducationalApplication",
              operatingSystem: "Android, iOS",
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
              url: SITE_URL,
              installUrl: PLAY_STORE_URL,
              inLanguage: ["ar", "en", "fr", "es", "de", "tr", "id", "ja"],
            }),
          }}
        />
      </head>
      <body className="antialiased bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <I18nProvider>{children}</I18nProvider>
        </ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
