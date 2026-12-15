import Link from "next/link";
import { ClockFace } from "@/components/ClockFace";
import { ArrowIcon, StarIcon } from "@/components/Icons";
import { Photo } from "@/components/Photo";
import { decimal, localize, plPlural, type Locale } from "@/lib/i18n";
import { clock, defaultInput } from "@/lib/planner";
import { bookHref, plannerHref, site } from "@/lib/site";

const sample = defaultInput(site.offersHair);
const headcount = 1 + sample.bridesmaids.count + sample.family.count + sample.flowerGirls.count;

const words = {
  en: {
    eyebrow: `Makeup studio · ${site.town}`,
    title: ["Your glow,", "right on time."],
    lead: "Makeup for wedding mornings, big nights and every day in between.",
    hair: " Hair too, so the whole look comes from one chair.",
    book: "Book a studio visit",
    plan: "Plan your wedding morning",
    reviews: (n: number) => `from ${n} sample reviews`,
    where: "Studio and on location",
    alt: "A makeup artist sweeping warm eyeshadow onto a client's eyelid",
    card: ["Wedding morning", "Ready by"],
    people: (n: number) => `${n} people · planned to the minute`,
  },
  pl: {
    eyebrow: "Studio makijażu · Orland Park",
    title: ["Twój blask,", "zawsze na czas."],
    lead: "Makijaż na poranek ślubu, wielkie wyjścia i na co dzień.",
    hair: " Do tego fryzury, więc całą stylizację zrobisz w jednym miejscu.",
    book: "Zarezerwuj wizytę",
    plan: "Zaplanuj poranek ślubu",
    // After "z" the noun is always genitive: z 1 przykładowej opinii, z 212 przykładowych opinii.
    reviews: (n: number) => `z ${n} ${n === 1 ? "przykładowej opinii" : "przykładowych opinii"}`,
    where: "W studiu i z dojazdem",
    alt: "Wizażystka nakłada ciepły cień na powiekę klientki",
    card: ["Poranek ślubu", "Wszystko gotowe na"],
    people: (n: number) => `${n} ${plPlural(n, "osoba", "osoby", "osób")} · zaplanowane co do minuty`,
  },
};

export function Hero({ locale }: { locale: Locale }) {
  const t = words[locale];
  return (
    <section className="relative overflow-clip">
      {/* soft blush light behind everything */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[38rem] w-[38rem] rounded-full bg-blush/45 blur-3xl"
      />
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-1/2 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-8 md:grid-cols-[1.05fr_1fr] md:gap-12 md:pb-24 md:pt-16">
        <div>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="display mt-4 text-[3.1rem] text-ink sm:text-6xl lg:text-[5.2rem]">
            {t.title[0]}
            <br />
            <em className="font-normal text-berry">{t.title[1]}</em>
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">
            {t.lead}
            {site.offersHair ? t.hair : ""}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href={localize(bookHref, locale)} className="btn btn-primary">
              {t.book}
            </Link>
            <Link href={localize(plannerHref, locale)} className="btn btn-ghost">
              {t.plan}
              <ArrowIcon />
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-soft">
            <li className="flex items-center gap-1.5">
              <span className="flex text-gold" aria-hidden="true">
                {Array.from({ length: 5 }, (_, i) => (
                  <StarIcon key={i} />
                ))}
              </span>
              <span>
                <strong className="text-ink">{decimal(site.rating.score, locale)}</strong> {t.reviews(site.rating.count)}
              </span>
            </li>
            <li>{t.where}</li>
            <li lang="pl" className="font-medium text-berry">
              Mówimy po polsku
            </li>
          </ul>
        </div>

        {/* photo composition */}
        <div className="relative mx-auto w-full max-w-md md:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[999px_999px_2rem_2rem] shadow-[0_40px_80px_-40px_rgb(111_33_65/0.55)] ring-1 ring-gold/40">
            <Photo name="hero-artist-eyes" alt={t.alt} sizes="(min-width: 768px) 45vw, 90vw" priority position="60% 30%" />
          </div>

          <div className="absolute -right-2 top-6 h-24 w-24 overflow-hidden rounded-full border-4 border-ivory shadow-xl ring-1 ring-gold/50 sm:-right-6 sm:h-32 sm:w-32">
            <Photo name="bridal-lashes-smile" alt="" sizes="128px" position="50% 30%" />
          </div>

          <div className="animate-float absolute -left-3 bottom-8 flex items-center gap-3 rounded-2xl bg-ivory/95 py-3 pl-3 pr-5 shadow-[0_20px_40px_-20px_rgb(42_27_34/0.45)] ring-1 ring-gold/30 backdrop-blur sm:-left-10">
            <ClockFace className="h-12 w-11" hour={2} minute={0} />
            <div className="leading-tight">
              <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-berry">{t.card[0]}</p>
              <p className="display text-lg text-ink">
                {t.card[1]} {clock(sample.readyBy, locale)}
              </p>
              <p className="text-xs text-ink-soft">{t.people(headcount)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
