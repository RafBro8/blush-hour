import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { DemoBanner } from "@/components/DemoBanner";
import { MobileBar } from "@/components/MobileBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/lib/site";
import "./globals.css";

// Display serif with a soft, warm optical size; self-hosted by next/font, so
// visitors never make a request to Google.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
});

// Friendly, very readable sans for everything else. latin-ext covers Polish.
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: `${site.name} | Makeup${site.offersHair ? " & Hair" : ""} Studio in ${site.town}, IL`,
  description: site.description,
  // A demo: kept out of search results, while crawling stays allowed.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#fbf6f2",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-berry focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <DemoBanner />
        <SiteHeader />
        {children}
        <SiteFooter />
        <MobileBar />
      </body>
    </html>
  );
}
