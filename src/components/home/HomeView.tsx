import { Hero } from "@/components/home/Hero";
import { Looks } from "@/components/home/Looks";
import { PlannerTeaser } from "@/components/home/PlannerTeaser";
import { Reviews } from "@/components/home/Reviews";
import { Ribbon } from "@/components/home/Ribbon";
import { Services } from "@/components/home/Services";
import { Steps } from "@/components/home/Steps";
import { TryOnTeaser } from "@/components/home/TryOnTeaser";
import { Visit } from "@/components/home/Visit";
import type { Locale } from "@/lib/i18n";

/** The home page, in either language. */
export function HomeView({ locale }: { locale: Locale }) {
  return (
    <main id="main">
      <Hero locale={locale} />
      <Ribbon locale={locale} />
      <Services locale={locale} />
      <PlannerTeaser locale={locale} />
      <Looks locale={locale} />
      <TryOnTeaser locale={locale} />
      <Steps locale={locale} />
      <Reviews locale={locale} />
      <Visit locale={locale} />
    </main>
  );
}
