import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";
import { Gallery } from "@/components/gallery/Gallery";
import { HeartIcon } from "@/components/gallery/HeartButton";
import { localize, type Locale } from "@/lib/i18n";
import { bookHref, plannerHref, site } from "@/lib/site";

export const galleryMeta = {
  en: {
    title: `Makeup Gallery: Bridal, Soft & Full Glam | ${site.name}`,
    description: `Bridal, soft glam and full glam looks${site.offersHair ? " and bridal hair" : ""} from ${site.name} in ${site.town}. Save the looks you love and bring them to your booking.`,
  },
  pl: {
    title: `Galeria makijażu: ślubny, delikatny i mocny glam | ${site.name}`,
    description: `Makijaże ślubne, delikatny i mocny glam${site.offersHair ? " oraz fryzury ślubne" : ""} od ${site.name} w Orland Parku. Zapisz ulubione i dołącz je do rezerwacji.`,
  },
};

const words = {
  en: {
    eyebrow: "The gallery",
    title: ["Find the look", "that feels like you."],
    tipStrong: "Tap the heart",
    tip: " on the looks you love. They collect on your Look board and come with your booking, so your artist sees them before you sit down.",
    tryOn: "Or try a colour on live",
    seen: "Seen something you love?",
    seenBody: "Every look is adjusted to your face, your skin and your day. Bring your favourites along.",
    book: "Book a studio visit",
    plan: "Plan my wedding morning",
  },
  pl: {
    eyebrow: "Galeria",
    title: ["Znajdź makijaż,", "w którym czujesz się sobą."],
    tipStrong: "Kliknij serce",
    tip: " przy makijażach, które Ci się podobają. Trafią na Twoją tablicę inspiracji i dołączą do rezerwacji, więc zobaczymy je, zanim usiądziesz na fotelu.",
    tryOn: "Albo przymierz kolor na żywo",
    seen: "Coś wpadło Ci w oko?",
    seenBody: "Każdy makijaż dopasowujemy do Twojej twarzy, skóry i okazji. Przynieś swoje ulubione.",
    book: "Zarezerwuj wizytę",
    plan: "Zaplanuj poranek ślubu",
  },
};

/** The gallery page, in either language. */
export function GalleryView({ locale }: { locale: Locale }) {
  const t = words[locale];
  return (
    <main id="main">
      <section className="relative overflow-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-blush/40 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl items-end gap-8 px-5 pb-10 pt-10 md:grid-cols-[1.5fr_1fr] md:pt-16">
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 className="display mt-3 text-5xl text-ink md:text-7xl">
              {t.title[0]} <em className="font-normal text-berry">{t.title[1]}</em>
            </h1>
          </div>
          <div className="flex items-start gap-3 rounded-[1.5rem] bg-blush-soft p-5 ring-1 ring-gold/30">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-berry text-ivory">
              <HeartIcon filled className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm leading-relaxed text-ink-soft">
                <strong className="text-ink">{t.tipStrong}</strong>
                {t.tip}
              </p>
              <Link
                href={localize("/try-on", locale)}
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-berry underline-offset-4 hover:underline"
              >
                {t.tryOn}
                <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <Gallery locale={locale} />
      </section>

      <section className="px-5 pb-20 md:pb-28">
        <div className="reveal mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-[2.5rem] bg-ink p-8 text-ivory md:flex-row md:items-center md:p-12">
          <div>
            <h2 className="display text-3xl md:text-4xl">{t.seen}</h2>
            <p className="mt-2 max-w-md text-ivory/75">{t.seenBody}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href={localize(bookHref, locale)} className="btn btn-light">
              {t.book}
            </Link>
            <Link href={localize(plannerHref, locale)} className="btn btn-outline-light">
              {t.plan}
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
