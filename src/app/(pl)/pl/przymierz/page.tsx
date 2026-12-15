import type { Metadata } from "next";
import { TryOnView, tryOnMeta } from "@/components/tryon/TryOnView";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = { ...tryOnMeta.pl, alternates: alternates("/try-on", "pl") };

export default function PolishTryOnPage() {
  return <TryOnView locale="pl" />;
}
