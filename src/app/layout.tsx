import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Playfair_Display, Amiri } from "next/font/google";
import "./globals.css";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import "swiper/css/effect-fade";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { siteConfig } from "@/lib/data";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.motto}`,
    template: `%s — ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  keywords: [
    "online Islamic academy",
    "Qur'an classes online",
    "learn classical Arabic",
    "Arabic syntax nahw online",
    "Arabic morphology sarf online",
    "Arabic rhetoric balaghah",
    "Arabic prosody arud",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Online Academy`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdfbf6" },
    { media: "(prefers-color-scheme: dark)", color: "#071427" },
  ],
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
};

/**
 * Runs before first paint so the stored theme is applied without a flash of the
 * wrong palette. Must stay in sync with `THEME_STORAGE_KEY` in ThemeProvider.
 */
const themeScript = `(function(){try{var k='mbif-theme';var s=localStorage.getItem(k);var d=s==='dark'||(!s&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}}catch(e){}})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: siteConfig.name,
  alternateName: `${siteConfig.shortName} Online Academy`,
  description: siteConfig.description,
  slogan: siteConfig.motto,
  founder: {
    "@type": "Person",
    name: siteConfig.founder,
    alternateName: siteConfig.founderEpithet,
  },
  url: siteConfig.url,
  email: siteConfig.email,
  telephone: siteConfig.phone,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} ${playfair.variable} ${amiri.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          // Theme must be resolved before paint; this is a static, developer
          // authored string with no interpolated input.
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <script
          type="application/ld+json"
          // Static, developer-authored object — no user input is interpolated.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <a
          href="#main"
          className="sr-only rounded-b-xl bg-brand px-6 py-3 font-semibold text-on-brand focus:not-sr-only focus:absolute focus:top-0 focus:left-1/2 focus:z-[100] focus:-translate-x-1/2"
        >
          Skip to main content
        </a>

        <ScrollProgress />
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
