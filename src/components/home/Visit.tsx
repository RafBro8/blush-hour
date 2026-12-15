import Link from "next/link";
import { DemoNumber } from "@/components/DemoNumber";
import { ChatIcon, PhoneIcon, PinIcon } from "@/components/Icons";
import { Photo } from "@/components/Photo";
import { localize, type Locale } from "@/lib/i18n";
import { bookHref, site } from "@/lib/site";

const words = {
  en: {
    alt: "A softly lit vanity mirror ringed with bulbs in the studio",
    eyebrow: "Visit the studio",
    title: "Come in, sit down, glow.",
    where: `Studio in ${site.town}, ${site.state}. On location across the south-west suburbs.`,
    open: `Open ${site.hours[0].days}, ${site.hours[0].time}, and on Saturdays.`,
    more: "Hours and travel fees",
    book: "Book a studio visit",
    text: "Text us",
  },
  pl: {
    alt: "Lustro toaletki w studiu, otoczone żarówkami i miękko oświetlone",
    eyebrow: "Odwiedź studio",
    title: "Wejdź, usiądź, rozbłyśnij.",
    where: `Studio w Orland Parku w stanie ${site.pl.state}. Z dojazdem na południowo-zachodnie przedmieścia Chicago.`,
    open: `Otwarte ${site.pl.hours[0].days.toLowerCase()}, ${site.pl.hours[0].time}, a także w soboty.`,
    more: "Godziny i opłaty za dojazd",
    book: "Zarezerwuj wizytę w studiu",
    text: "Napisz SMS",
  },
};

export function Visit({ locale }: { locale: Locale }) {
  const t = words[locale];
  return (
    <section id="visit" className="px-5 pb-20 md:pb-28">
      <div className="reveal mx-auto grid max-w-6xl overflow-hidden rounded-[2.5rem] bg-blush-soft ring-1 ring-gold/30 md:grid-cols-[1fr_1.1fr]">
        <div className="relative min-h-72">
          <Photo name="studio-vanity" alt={t.alt} sizes="(min-width: 768px) 45vw, 100vw" />
        </div>
        <div className="p-8 md:p-12">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="display mt-3 text-4xl text-ink md:text-5xl">{t.title}</h2>
          <p className="mt-4 flex items-start gap-2 text-ink-soft">
            <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-berry" />
            {t.where}
          </p>
          <p className="mt-3 text-sm text-ink-soft">
            {t.open}{" "}
            <Link href={localize("/book#visit", locale)} className="font-semibold text-berry underline underline-offset-4">
              {t.more}
            </Link>
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href={localize(bookHref, locale)} className="btn btn-primary">
              {t.book}
            </Link>
            <a href={site.phoneHref} className="btn btn-ghost">
              <PhoneIcon className="h-4 w-4" />
              {site.phone}
            </a>
            <a href={site.smsHref} className="btn btn-ghost">
              <ChatIcon className="h-4 w-4" />
              {t.text}
            </a>
          </div>
          <DemoNumber locale={locale} className="mt-3" />
        </div>
      </div>
    </section>
  );
}
