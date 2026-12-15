import Link from "next/link";
import { AreaMap } from "@/components/book/AreaMap";
import { StudioBooking } from "@/components/book/StudioBooking";
import { DemoNumber } from "@/components/DemoNumber";
import { ArrowIcon, ChatIcon, PhoneIcon, PinIcon } from "@/components/Icons";
import { money, prices, townName, travel } from "@/data/prices";
import { localize, type Locale } from "@/lib/i18n";
import { plannerHref, site } from "@/lib/site";

export const bookMeta = {
  en: {
    title: `Book a Makeup Appointment in ${site.town} | ${site.name}`,
    description: `Book a studio visit online in a minute, or call or text ${site.phone}. Opening hours, and the towns we travel to for weddings.`,
  },
  pl: {
    title: `Rezerwacja wizyty: makijaż w Orland Parku | ${site.name}`,
    description: `Zarezerwuj wizytę w studiu online w minutę albo zadzwoń lub napisz SMS: ${site.phone}. Godziny otwarcia i miejscowości, do których dojeżdżamy na śluby.`,
  },
};

const words = {
  en: {
    eyebrow: "Book and visit",
    title: ["Your chair", "is ready."],
    lead: "Book a studio visit in under a minute. For a wedding, plan your morning first and we will check your date.",
    wedding: "Planning a wedding?",
    weddingBody: "Wedding mornings are not booked by the hour. Plan yours and see the estimate.",
    plan: "Plan my morning",
    talk: "Rather talk?",
    text: "Text us",
    languages: "We answer in English and Polish.",
    visitEyebrow: "Visit and travel",
    visitTitle: ["In the studio,", "or at your door."],
    address: `Studio in ${site.town}, ${site.state}, with free parking at the door. The exact address comes with your booking confirmation.`,
    hours: "Opening hours",
    travel: "Travel for weddings and events",
    ask: "Ask us",
    free: "Free",
    note: `One travel fee per booking, however many artists come. Arrivals before 7:00 am add ${money(prices.earlyStart)} per artist.`,
  },
  pl: {
    eyebrow: "Rezerwacja i dojazd",
    title: ["Twój fotel", "już czeka."],
    lead: "Wizytę w studiu zarezerwujesz w niecałą minutę. Przy ślubie najpierw zaplanuj poranek, a my sprawdzimy termin.",
    wedding: "Planujesz ślub?",
    weddingBody: "Poranków ślubnych nie rezerwuje się na godziny. Zaplanuj swój i zobacz wycenę.",
    plan: "Zaplanuj poranek",
    talk: "Wolisz porozmawiać?",
    text: "Napisz SMS",
    languages: "Odpowiadamy po polsku i po angielsku.",
    visitEyebrow: "Studio i dojazd",
    visitTitle: ["W studiu", "albo u Ciebie."],
    address: `Studio w Orland Parku w stanie ${site.pl.state}, z bezpłatnym parkingiem pod drzwiami. Dokładny adres dostaniesz w potwierdzeniu rezerwacji.`,
    hours: "Godziny otwarcia",
    travel: "Dojazd na śluby i wydarzenia",
    ask: "Zapytaj",
    free: "Bezpłatnie",
    note: `Jedna opłata za dojazd na rezerwację, bez względu na liczbę osób z zespołu. Przyjazd przed 7:00 to dodatkowe ${money(prices.earlyStart, "pl")} za każdą osobę z zespołu.`,
  },
};

/** The booking and visit page, in either language. */
export function BookView({ locale }: { locale: Locale }) {
  const t = words[locale];
  const hours = locale === "pl" ? site.pl.hours : site.hours;
  return (
    <main id="main">
      <section className="relative overflow-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-blush/40 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-10 md:pt-16">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="display mt-3 text-5xl text-ink md:text-7xl">
            {t.title[0]} <em className="font-normal text-berry">{t.title[1]}</em>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">{t.lead}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-start gap-10 px-5 pb-20 lg:grid-cols-[1fr_20rem]">
        <StudioBooking locale={locale} />
        <aside className="grid gap-4 lg:sticky lg:top-24">
          <div className="rounded-[2rem] bg-ink p-6 text-ivory">
            <h2 className="display text-2xl">{t.wedding}</h2>
            <p className="mt-2 text-sm text-ivory/75">{t.weddingBody}</p>
            <Link href={localize(plannerHref, locale)} className="btn btn-light mt-4">
              {t.plan}
              <ArrowIcon />
            </Link>
          </div>
          <div className="rounded-[2rem] bg-white p-6 ring-1 ring-gold/25">
            <h2 className="display text-2xl text-ink">{t.talk}</h2>
            <div className="mt-4 grid gap-2">
              <a href={site.phoneHref} className="btn btn-ghost">
                <PhoneIcon className="h-4 w-4" />
                {site.phone}
              </a>
              <a href={site.smsHref} className="btn btn-ghost">
                <ChatIcon className="h-4 w-4" />
                {t.text}
              </a>
            </div>
            <p className="mt-3 text-xs text-ink-soft">{t.languages}</p>
            <DemoNumber locale={locale} className="mt-1" />
          </div>
        </aside>
      </section>

      <section id="visit" className="scroll-mt-20 bg-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.1fr] md:py-24">
          <div>
            <p className="eyebrow">{t.visitEyebrow}</p>
            <h2 className="display mt-3 text-4xl text-ink md:text-5xl">
              {t.visitTitle[0]} <em className="font-normal text-berry">{t.visitTitle[1]}</em>
            </h2>
            <p className="mt-4 flex items-start gap-2 text-ink-soft">
              <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-berry" />
              {t.address}
            </p>

            <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-gold-deep">{t.hours}</h3>
            <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[auto_1fr]">
              {hours.map((h) => (
                <div key={h.days} className="contents">
                  <dt className="font-semibold text-ink">{h.days}</dt>
                  <dd className="text-ink-soft">{h.time}</dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-gold-deep">{t.travel}</h3>
            <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
              {travel.map((v) => (
                <li key={v.town} className="flex justify-between gap-3 border-b border-gold/25 py-1">
                  <span className="text-ink">{townName(v.town, locale)}</span>
                  <span className="font-semibold text-ink-soft">
                    {v.fee === null ? t.ask : v.fee === 0 ? t.free : money(v.fee, locale)}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-ink-soft">{t.note}</p>
          </div>
          <div className="self-start rounded-[2.5rem] bg-ivory p-5 ring-1 ring-gold/30 md:p-8">
            <AreaMap locale={locale} />
          </div>
        </div>
      </section>
    </main>
  );
}
