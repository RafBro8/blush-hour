import type { Metadata } from "next";
import { BridalView, bridalMeta } from "@/components/bridal/BridalView";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = { ...bridalMeta.en, alternates: alternates("/bridal", "en") };

export default function BridalPage() {
  return <BridalView locale="en" />;
}
