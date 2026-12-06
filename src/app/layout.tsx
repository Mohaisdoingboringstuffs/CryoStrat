import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import SiteHeader from "@/components/stratovane/site-header";
import SiteFooter from "@/components/stratovane/site-footer";
import { CATEGORY, COMPANY, PRODUCT, TAGLINE } from "@/lib/brand";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col bg-white text-zinc-950 antialiased`}
      >
        <SiteHeader />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
          {children}
        </main>
        <SiteFooter />
        <Toaster />
      </body>
    </html>
  );
}
