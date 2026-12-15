import type { Metadata } from "next";
import { AboutView, aboutMeta } from "@/components/about/AboutView";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = { ...aboutMeta.en, alternates: alternates("/about", "en") };

export default function AboutPage() {
  return <AboutView locale="en" />;
}
