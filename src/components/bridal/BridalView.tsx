import { Planner } from "@/components/bridal/Planner";
import { ArrowIcon, StarIcon } from "@/components/Icons";
import { Photo } from "@/components/Photo";
import { faq, process } from "@/data/bridal";
import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export const bridalMeta = {
  en: {
    title: `Bridal Makeup${site.offersHair ? " & Hair" : ""} | Plan Your Wedding Morning | ${site.name}`,
    description: `Plan your wedding morning in a minute: when the team arrives, who sits in which chair, and the estimate. Bridal makeup${
      site.offersHair ? " and hair" : ""
    } across ${site.town} and the south-west suburbs.`,
  },
  pl: {
    title: `${site.offersHair ? "Makijaż i fryzura ślubna" : "Makijaż ślubny"} | Zaplanuj poranek ślubu | ${site.name}`,
    description: `Zaplanuj poranek ślubu w minutę: kiedy przyjeżdża zespół, kto siada na który fotel i ile to kosztuje. Makijaż ślubny${
      site.offersHair ? " i fryzury" : ""
    } w Orland Parku i na południowo-zachodnich przedmieściach Chicago.`,
  },
};

const words = {
  en: {
    eyebrow: "Wedding mornings",
    title: ["Your wedding morning,", "without the rush."],
    lead: "Bridal makeup that lasts from the first look to the last dance",
    leadHair: ", with hair for you and your party",
    leadEnd: ". Plan the whole morning here and see the price before you even ask.",
    plan: "Plan my morning",
    questions: "Questions brides ask",
    loved: "Loved by brides from Orland Park to New Lenox",
    alts: [
      "A bride in a lace robe having her makeup finished by an artist",
      "Loose bridal waves with a delicate floral hair vine",
      "A bride holding a bouquet of roses",
    ],
    howEyebrow: "How it works",
    howTitle: ["Five calm steps to", "“I do”."],
    plannerEyebrow: "Plan your Blush Hour",
    plannerTitle: ["Your morning,", "timed to the minute."],
    plannerLead: "Tell us when everyone must be ready and who is getting glam. Watch the morning and the estimate change as you go.",
    faqTitle: ["Good to", "know."],
    faqMore: "Something else on your mind? Call or text",
  },
  pl: {
    eyebrow: "Poranek ślubu",
    title: ["Poranek ślubu", "bez pośpiechu."],
    lead: "Makijaż ślubny, który wytrzyma od pierwszego spojrzenia do ostatniego tańca",
    leadHair: ", z fryzurami dla Ciebie i Twoich bliskich",
    leadEnd: ". Zaplanuj tu cały poranek i zobacz cenę, zanim w ogóle zapytasz.",
    plan: "Zaplanuj poranek",
    questions: "Najczęstsze pytania",
    loved: "Polecane przez panny młode od Orland Parku po New Lenox",
    alts: [
      "Panna młoda w koronkowym szlafroku podczas wykańczania makijażu",
      "Luźne ślubne fale z delikatną kwiatową ozdobą we włosach",
      "Panna młoda z bukietem róż",
    ],
    howEyebrow: "Jak to działa",
    howTitle: ["Pięć spokojnych kroków do", "„tak”."],
    plannerEyebrow: "Zaplanuj swoją Blush Hour",
    plannerTitle: ["Twój poranek,", "co do minuty."],
    plannerLead: "Powiedz nam, na którą wszystko ma być gotowe i kto siada na fotel. Poranek i wycena zmieniają się na bieżąco.",
    faqTitle: ["Dobrze", "wiedzieć."],
    faqMore: "Masz inne pytanie? Zadzwoń albo napisz SMS:",
  },
};

/** The wedding mornings page with the planner, in either language. */
export function BridalView({ locale }: { locale: Locale }) {
  const t = words[locale];
  const questions = faq.filter((f) => site.offersHair || !f.hair);
  return (
    <main id="main">
      {/* hero */}
      <section className="relative overflow-clip print:hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-blush/45 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-10 md:grid-cols-[1.1fr_1fr] md:pt-16">
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 className="display mt-3 text-5xl text-ink md:text-7xl">
              {t.title[0]} <em className="font-normal text-berry">{t.title[1]}</em>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">
              {t.lead}
              {site.offersHair ? t.leadHair : ""}
              {t.leadEnd}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#planner" className="btn btn-primary">
                {t.plan}
                <ArrowIcon />
              </a>
              <a href="#questions" className="btn btn-ghost">
                {t.questions}
              </a>
            </div>
            <p className="mt-6 flex items-center gap-2 text-sm text-ink-soft">
              <span className="flex text-gold" aria-hidden="true">
                {Array.from({ length: 5 }, (_, i) => (
                  <StarIcon key={i} />
                ))}
              </span>
              {t.loved}
            </p>
          </div>
          <div className="relative grid grid-cols-[1.3fr_1fr] gap-3">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[999px_999px_1.5rem_1.5rem] ring-1 ring-gold/40">
              <Photo name="bridal-chair" alt={t.alts[0]} sizes="(min-width: 768px) 28vw, 55vw" priority position="50% 30%" />
            </div>
            <div className="mt-14 space-y-3">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] ring-1 ring-gold/40">
                <Photo name="bridal-hair-accessory" alt={t.alts[1]} sizes="(min-width: 768px) 20vw, 40vw" />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-full ring-1 ring-gold/40">
                <Photo name="bride-roses" alt={t.alts[2]} sizes="(min-width: 768px) 20vw, 40vw" position="50% 20%" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* process */}
      <section className="bg-cream print:hidden">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="eyebrow">{t.howEyebrow}</p>
          <h2 className="display mt-3 text-4xl text-ink md:text-5xl">
            {t.howTitle[0]} <em className="font-normal text-berry">{t.howTitle[1]}</em>
          </h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((p, i) => (
              <li key={p.title.en} className="reveal rounded-[1.75rem] bg-ivory p-5 ring-1 ring-gold/25">
                <span className="display flex h-11 w-11 items-center justify-center rounded-full bg-blush text-xl text-berry-deep">
                  {i + 1}
                </span>
                <h3 className="display mt-4 text-xl text-ink">{p.title[locale]}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{p.body[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* the planner */}
      <section id="planner" className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="max-w-2xl print:hidden">
          <p className="eyebrow">{t.plannerEyebrow}</p>
          <h2 className="display mt-3 text-4xl text-ink md:text-6xl">
            {t.plannerTitle[0]} <em className="font-normal text-berry">{t.plannerTitle[1]}</em>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">{t.plannerLead}</p>
        </div>
        <div className="mt-10">
          <Planner locale={locale} />
        </div>
      </section>

      {/* FAQ */}
      <section id="questions" className="bg-cream print:hidden">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1fr_1.6fr] md:py-24">
          <div>
            <p className="eyebrow">{t.questions}</p>
            <h2 className="display mt-3 text-4xl text-ink md:text-5xl">
              {t.faqTitle[0]} <em className="font-normal text-berry">{t.faqTitle[1]}</em>
            </h2>
            <p className="mt-4 text-ink-soft">
              {t.faqMore} <span className="whitespace-nowrap">{site.phone}</span>.
            </p>
          </div>
          <div className="divide-y divide-gold/30 rounded-[2rem] bg-ivory px-6 ring-1 ring-gold/25">
            {questions.map((f) => {
              // The English site asks one question in Polish; mark it so it is read out in Polish.
              const lang = locale === "en" ? f.enLang : undefined;
              return (
                <details key={f.q.en} name="faq" className="group py-1">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    <span lang={lang}>{f.q[locale]}</span>
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blush-soft text-lg text-berry transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p lang={lang} className="pb-5 pr-10 leading-relaxed text-ink-soft">
                    {f.a[locale]}
                  </p>
                </details>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
