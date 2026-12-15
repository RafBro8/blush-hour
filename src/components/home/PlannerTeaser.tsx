import Link from "next/link";
import { ClockFace } from "@/components/ClockFace";
import { ArrowIcon } from "@/components/Icons";
import { money } from "@/data/prices";
import { localize, type Locale } from "@/lib/i18n";
import { buildPlan, clock, defaultInput, keyMoments, whoLine } from "@/lib/planner";
import { plannerHref, site } from "@/lib/site";

const words = {
  en: {
    eyebrow: "Plan your Blush Hour",
    title: ["Your wedding morning,", "timed to the minute."],
    lead: "Tell us when you need to be ready and who is getting glam. We map the whole morning, chair by chair, and show you the estimate before you even ask.",
    points: ["See when every person sits down", "Know the cost before you enquire", "Send the whole plan with one tap"],
    button: "Plan my morning",
    sample: "Sample morning",
    ready: "Ready by",
    photos: "Everyone ready. Photos!",
    estimate: "Estimate, trial included",
    from: "from",
  },
  pl: {
    eyebrow: "Zaplanuj swoją Blush Hour",
    title: ["Poranek ślubu,", "zaplanowany co do minuty."],
    lead: "Powiedz nam, na którą wszystko ma być gotowe i kto siada na fotel. Rozpiszemy cały poranek, fotel po fotelu, i pokażemy wycenę, zanim w ogóle zapytasz.",
    points: ["Zobacz, kiedy każda osoba siada na fotel", "Poznaj koszt przed wysłaniem zapytania", "Wyślij cały plan jednym kliknięciem"],
    button: "Zaplanuj poranek",
    sample: "Przykładowy poranek",
    ready: "Wszystko gotowe na",
    photos: "Wszyscy gotowi. Zdjęcia!",
    estimate: "Wycena z makijażem próbnym",
    from: "od",
  },
};

/** A preview of the wedding-morning planner: one sample morning, laid out the way the planner shows it. */
export function PlannerTeaser({ locale }: { locale: Locale }) {
  const t = words[locale];
  const input = defaultInput(site.offersHair);
  const plan = buildPlan(input, site.offersHair);
  const moments = keyMoments(plan, locale);
  // The time column is narrow: "2:00" in English (the am/pm is in the heading), "14:00" in Polish.
  const short = (mins: number) => clock(mins, locale).replace(/ [ap]m$/, "");
  return (
    <section id="planner" className="relative overflow-clip bg-ink text-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-10 h-[30rem] w-[30rem] rounded-full bg-berry/50 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
        <div className="reveal">
          <p className="eyebrow !text-blush">{t.eyebrow}</p>
          <h2 className="display mt-3 text-4xl md:text-6xl">
            {t.title[0]} <em className="font-normal text-blush">{t.title[1]}</em>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ivory/75">{t.lead}</p>
          <ul className="mt-6 space-y-2 text-ivory/85">
            {t.points.map((p) => (
              <li key={p}>&#10022;&nbsp; {p}</li>
            ))}
          </ul>
          <Link href={localize(plannerHref, locale)} className="btn btn-light mt-8">
            {t.button}
            <ArrowIcon />
          </Link>
        </div>

        <div className="reveal relative">
          <ClockFace
            detailed
            spin
            hour={2}
            minute={0}
            className="absolute -right-6 -top-14 hidden h-44 w-40 opacity-90 drop-shadow-2xl md:block"
          />
          <div className="rounded-[2rem] bg-ivory p-6 text-ink shadow-2xl ring-1 ring-gold/40 md:p-8">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-berry">{t.sample}</p>
                <p className="display mt-1 text-2xl">
                  {t.ready} {clock(plan.readyBy, locale)}
                </p>
                <p className="text-sm text-ink-soft">{whoLine(input, locale)}</p>
              </div>
            </div>
            <ol className="mt-6 space-y-0">
              {moments.map((s) => (
                <li key={`${s.time}-${s.who}-${s.what}`} className="relative grid grid-cols-[3.6rem_1fr] gap-3 pb-4">
                  <span className="pt-0.5 text-sm font-semibold tabular-nums text-berry">{short(s.time)}</span>
                  <div className="relative border-l-2 border-blush pl-4">
                    <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full border-2 border-ivory bg-berry" />
                    <p className="font-semibold">{s.who}</p>
                    <p className="text-sm text-ink-soft">{s.what}</p>
                  </div>
                </li>
              ))}
              <li className="grid grid-cols-[3.6rem_1fr] gap-3">
                <span className="text-sm font-semibold tabular-nums text-berry">{short(plan.readyBy)}</span>
                <p className="display rounded-xl bg-blush-soft px-4 py-2 text-lg text-berry-deep">{t.photos}</p>
              </li>
            </ol>
            <div className="gold-rule my-5" />
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-ink-soft">{t.estimate}</span>
              <span className="display whitespace-nowrap text-2xl text-ink">
                {t.from} {money(plan.total, locale)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
