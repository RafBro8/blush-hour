import Link from "next/link";
import { ArrowIcon, SparkIcon } from "@/components/Icons";
import { Photo } from "@/components/Photo";
import { GiftCards } from "@/components/services/GiftCards";
import { DemoNumber } from "@/components/DemoNumber";
import { ServiceMenu } from "@/components/services/ServiceMenu";
import { cleanKit, onLocation } from "@/data/services";
import { localize, type Locale } from "@/lib/i18n";
import { bookHref, plannerHref, site } from "@/lib/site";

export const servicesMeta = {
  en: {
    title: `Services & Prices | ${site.name}, ${site.town}`,
    description: `Bridal, event and studio makeup${site.offersHair ? " and hair" : ""}, and one-to-one lessons, with prices. ${site.name}, ${site.town}, Illinois.`,
  },
  pl: {
    title: `Usługi i ceny | ${site.name}, Orland Park`,
    description: `Makijaż ślubny, okolicznościowy i w studiu${site.offersHair ? ", fryzury" : ""} oraz lekcje makijażu, z cenami. ${site.name}, Orland Park, Illinois.`,
  },
};

const words = {
  en: {
    eyebrow: "Services & prices",
    title: ["Every look,", "clearly priced."],
    lead: "No rate sheet to request and no waiting for a quote. These are our starting prices; for a wedding, the planner adds it all up for you.",
    alt: "Rose-gold makeup brushes, blush and lipsticks on a peach background",
    onLocation: "On location",
    wedding: "Planning a wedding?",
    weddingBody: "See the whole morning and the total for your party in a minute.",
    plan: "Plan my morning",
    kitEyebrow: "The clean kit promise",
    kitTitle: ["Beautiful, and", "properly clean."],
    ready: "Ready when you are.",
    readyBody: "Book a studio visit online, or call or text and we will find you a time.",
    book: "Book a studio visit",
  },
  pl: {
    eyebrow: "Usługi i ceny",
    title: ["Wszystkie usługi,", "jasne ceny."],
    lead: "Bez proszenia o cennik i czekania na wycenę. To nasze ceny wyjściowe, a przy ślubie planer sam wszystko zsumuje.",
    alt: "Pędzle w kolorze różowego złota, róż i szminki na brzoskwiniowym tle",
    onLocation: "Z dojazdem",
    wedding: "Planujesz ślub?",
    weddingBody: "W minutę zobaczysz cały poranek i koszt dla wszystkich osób.",
    plan: "Zaplanuj poranek",
    kitEyebrow: "Obietnica czystości",
    kitTitle: ["Pięknie i", "naprawdę czysto."],
    ready: "Czekamy na Ciebie.",
    readyBody: "Zarezerwuj wizytę w studiu online albo zadzwoń lub napisz SMS, a znajdziemy dla Ciebie termin.",
    book: "Zarezerwuj wizytę",
  },
};

/** The services and prices page, in either language. */
export function ServicesView({ locale }: { locale: Locale }) {
  const t = words[locale];
  return (
    <main id="main">
      <section className="relative overflow-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-blush/40 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl items-end gap-10 px-5 pb-10 pt-10 md:grid-cols-[1.4fr_1fr] md:pt-16">
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 className="display mt-3 text-5xl text-ink md:text-7xl">
              {t.title[0]} <em className="font-normal text-berry">{t.title[1]}</em>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">{t.lead}</p>
          </div>
          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-[2rem] ring-1 ring-gold/30 md:block">
            <Photo name="product-pink-brushes" alt={t.alt} sizes="35vw" priority />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <ServiceMenu locale={locale} />
        <div className="mt-8 grid gap-4 md:grid-cols-[1.3fr_1fr]">
          <div className="rounded-[2rem] bg-blush-soft p-6 md:p-8">
            <h2 className="display text-2xl text-ink">{t.onLocation}</h2>
            <ul className="mt-3 space-y-2 text-ink-soft">
              {onLocation[locale].map((l) => (
                <li key={l} className="flex gap-2">
                  <SparkIcon className="mt-1 h-3.5 w-3.5 shrink-0 text-berry" />
                  {l}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-between gap-4 rounded-[2rem] bg-ink p-6 text-ivory md:p-8">
            <div>
              <h2 className="display text-2xl">{t.wedding}</h2>
              <p className="mt-2 text-ivory/75">{t.weddingBody}</p>
            </div>
            <Link href={localize(plannerHref, locale)} className="btn btn-light self-start">
              {t.plan}
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-24">
          <div className="reveal max-w-2xl">
            <p className="eyebrow">{t.kitEyebrow}</p>
            <h2 className="display mt-3 text-4xl text-ink md:text-5xl">
              {t.kitTitle[0]} <em className="font-normal text-berry">{t.kitTitle[1]}</em>
            </h2>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cleanKit.map((c) => (
              <li key={c.title.en} className="reveal rounded-[2rem] bg-ivory p-6 ring-1 ring-gold/25">
                <SparkIcon className="h-5 w-5 text-berry" />
                <h3 className="display mt-3 text-xl text-ink">{c.title[locale]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{c.body[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-20 md:grid-cols-[1.2fr_1fr] md:py-24">
        <GiftCards locale={locale} />
        <div className="flex flex-col justify-center rounded-[2.5rem] bg-white p-8 ring-1 ring-gold/25 md:p-12">
          <h2 className="display text-3xl text-ink">{t.ready}</h2>
          <p className="mt-3 text-ink-soft">{t.readyBody}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href={localize(bookHref, locale)} className="btn btn-primary">
              {t.book}
            </Link>
            <a href={site.phoneHref} className="btn btn-ghost">
              {site.phone}
            </a>
          </div>
          <DemoNumber locale={locale} className="mt-3" />
        </div>
      </section>
    </main>
  );
}
