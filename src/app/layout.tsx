import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import SiteHeader from "@/components/stratotherm/site-header";
import SiteFooter from "@/components/stratotherm/site-footer";
import { CATEGORY, COMPANY, PRODUCT, TAGLINE } from "@/lib/brand";

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: `${COMPANY} · ${TAGLINE}`,
  description: `${COMPANY} is developing ${PRODUCT}, a passive radiative cooling treatment for electronics enclosures. Explore the product, markets, live heat-balance model, literature benchmark and limitations.`,
  keywords: [
    COMPANY,
    PRODUCT,
    "passive radiative cooling",
    "electronics cooling",
    "thermal management",
    "anodic alumina",
    "Conrad Challenge",
    CATEGORY,
  ],
  authors: [{ name: COMPANY }],
  openGraph: {
    title: `${COMPANY} · ${TAGLINE}`,
    description:
      "Passive radiative cooling for electronics. Product, markets, live model and honest limitations.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: COMPANY,
    description: TAGLINE,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${plexSans.variable} ${plexMono.variable} flex min-h-screen flex-col antialiased`}>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <Toaster />
      </body>
    </html>
  );
}
