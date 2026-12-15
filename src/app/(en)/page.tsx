import type { Metadata } from "next";
import { HomeView } from "@/components/home/HomeView";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = { alternates: alternates("/", "en") };

export default function Home() {
  return <HomeView locale="en" />;
}
