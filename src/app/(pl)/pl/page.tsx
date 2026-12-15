import type { Metadata } from "next";
import { HomeView } from "@/components/home/HomeView";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = { alternates: alternates("/", "pl") };

export default function PolishHome() {
  return <HomeView locale="pl" />;
}
