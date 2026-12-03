import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { ThemeProvider, THEME_SCRIPT } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LoadingScreen } from "@/components/LoadingScreen";
import { MobileReserveBar } from "@/components/MobileReserveBar";
import { RESTAURANT } from "@/content/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
  preload: true,
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? RESTAURANT.website,
  ),
  title: {
    default: `${RESTAURANT.name} ${RESTAURANT.nameZh} — Cantonese Fine Dining & Private Events`,
    template: `%s · ${RESTAURANT.name}`,
  },
  description: RESTAURANT.description,
  keywords: [
    "Chinese fine dining",
    "Cantonese",
    "reservation",
    "private dining",
    "yum cha",
    "dim sum",
    "Chef's table",
    "San Francisco Chinatown",
    RESTAURANT.name,
  ],
  authors: [{ name: RESTAURANT.name }],
  applicationName: RESTAURANT.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: RESTAURANT.website,
    siteName: RESTAURANT.name,
    title: `${RESTAURANT.name} ${RESTAURANT.nameZh} — Fire. Craft. Ritual.`,
    description: RESTAURANT.description,
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${RESTAURANT.name} — Cantonese Fine Dining`,
    description: RESTAURANT.description,
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/favicon.ico" }],
  },
  formatDetection: { telephone: true, address: true, email: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
    { media: "(prefers-color-scheme: light)", color: "#f4f0e8" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        {/* no-flash theme script: runs before paint */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-screen antialiased">
        {/* skip link for keyboard users */}
        <a href="#top" className="skip-link">
          Skip to content
        </a>

        <ThemeProvider>
          <LoadingScreen />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <MobileReserveBar />
        </ThemeProvider>
      </body>
    </html>
  );
}
