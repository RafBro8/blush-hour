import type { Metadata } from "next";
import { BridalView, bridalMeta } from "@/components/bridal/BridalView";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = { ...bridalMeta.pl, alternates: alternates("/bridal", "pl") };

export default function PolishBridalPage() {
  return <BridalView locale="pl" />;
}
