import type { Metadata, Viewport } from "next";
import { SiteShell } from "@/components/SiteShell";
import { site } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | Makeup${site.offersHair ? " & Hair" : ""} Studio in ${site.town}, IL`,
  description: site.description,
  // A demo: kept out of search results, while crawling stays allowed.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#fbf6f2",
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
