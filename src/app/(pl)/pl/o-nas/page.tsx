import type { Metadata } from "next";
import { AboutView, aboutMeta } from "@/components/about/AboutView";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = { ...aboutMeta.pl, alternates: alternates("/about", "pl") };

export default function PolishAboutPage() {
  return <AboutView locale="pl" />;
}
