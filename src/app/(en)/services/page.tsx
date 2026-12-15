import type { Metadata } from "next";
import { ServicesView, servicesMeta } from "@/components/services/ServicesView";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = { ...servicesMeta.en, alternates: alternates("/services", "en") };

export default function ServicesPage() {
  return <ServicesView locale="en" />;
}
