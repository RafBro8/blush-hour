import type { Metadata, Viewport } from "next";
import { SiteShell } from "@/components/SiteShell";
import { site } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | Studio makijażu${site.offersHair ? " i fryzur" : ""} w Orland Parku, IL`,
  description: site.pl.description,
  // A demo: kept out of search results, while crawling stays allowed.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#fbf6f2",
};

/** The Polish site: its own page shell, so pages are served with lang="pl". */
export default function PolishLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell locale="pl">{children}</SiteShell>;
}
