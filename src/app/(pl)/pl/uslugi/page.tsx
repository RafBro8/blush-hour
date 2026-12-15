import type { Metadata } from "next";
import { ServicesView, servicesMeta } from "@/components/services/ServicesView";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = { ...servicesMeta.pl, alternates: alternates("/services", "pl") };

export default function PolishServicesPage() {
  return <ServicesView locale="pl" />;
}
