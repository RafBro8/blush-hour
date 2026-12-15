import type { Metadata } from "next";
import { TryOnView, tryOnMeta } from "@/components/tryon/TryOnView";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = { ...tryOnMeta.en, alternates: alternates("/try-on", "en") };

export default function TryOnPage() {
  return <TryOnView locale="en" />;
}
