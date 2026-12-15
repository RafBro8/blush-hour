import Link from "next/link";
import { SparkIcon } from "@/components/Icons";
import { Photo } from "@/components/Photo";
import { artists, facts, languageNames, story, studio } from "@/data/about";
import { localize, plPlural, type Locale } from "@/lib/i18n";
import { bookHref, plannerHref, site } from "@/lib/site";

export const aboutMeta = {
  en: {
    title: `About Us: Makeup Artists in ${site.town} | ${site.name}`,
    description: `Meet the ${site.name} artists: bridal makeup${site.offersHair ? " and hair" : ""} in ${site.town}, Illinois, in English and Polish.`,
  },
  pl: {
    title: `O nas: makijażystki w Orland Parku | ${site.name}`,
    description: `Poznaj zespół ${site.name}: makijaż ślubny${site.offersHair ? " i fryzury" : ""} w Orland Parku w stanie Illinois, po polsku i po angielsku.`,
  },
};

const words = {
  en: {
    eyebrow: `About ${site.name}`,
    title: ["We watch the clock,", "so you do not have to."],
    vanity: "A softly lit vanity mirror ringed with bulbs in the studio",
    numbers: "In numbers",
    meet: "Meet the artists",
    team: ["Small team,", "steady hands."],
    knownFor: "Known for",
    years: (n: number) => `${n} years`,
    welcomeEyebrow: "Mówimy po polsku",
    studio: "The studio",
    tools: "Rose-gold makeup brushes fanned out of a pouch beside pink roses",
    hello: "Come and say hello.",
    helloBody: "Book a studio visit, or plan your wedding morning and we will take it from there.",
    book: "Book a studio visit",
    plan: "Plan my wedding morning",
  },
  pl: {
    eyebrow: `O ${site.name}`,
    title: ["Pilnujemy czasu,", "a Ty odpoczywasz."],
    vanity: "Delikatnie oświetlone lustro z żarówkami w studiu",
    numbers: "W liczbach",
    meet: "Poznaj nasz zespół",
    team: ["Mały zespół,", "pewna ręka."],
    knownFor: "Specjalności",
    years: (n: number) => `${n} ${plPlural(n, "rok", "lata", "lat")}`,
    welcomeEyebrow: "Po polsku i po angielsku",
    studio: "Studio",
    tools: "Pędzle w kolorze różowego złota w kosmetyczce obok różowych róż",
    hello: "Wpadnij się przywitać.",
    helloBody: "Zarezerwuj wizytę w studiu albo zaplanuj poranek ślubu, a resztą zajmiemy się my.",
    book: "Zarezerwuj wizytę",
    plan: "Zaplanuj poranek ślubu",
  },
};

/** The about page, in either language. */
export function AboutView({ locale }: { locale: Locale }) {
  const t = words[locale];
  const team = artists.filter((a) => site.offersHair || !a.hair);
  return (
    <main id="main">
      <section className="relative overflow-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-blush/40 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-10 md:grid-cols-[1.2fr_1fr] md:pt-16">
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 className="display mt-3 text-5xl text-ink md:text-7xl">
              {t.title[0]} <em className="font-normal text-berry">{t.title[1]}</em>
            </h1>
            <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-ink-soft">
              {story[locale].map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
          </div>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[var(--radius-arch)] ring-1 ring-gold/30">
            <Photo name="studio-vanity" alt={t.vanity} sizes="(min-width: 768px) 384px, 90vw" priority />
          </div>
        </div>
      </section>

      <section aria-label={t.numbers} className="border-y border-gold/30 bg-cream">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-10 md:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label.en}>
              <dt className="sr-only">{f.label[locale]}</dt>
              <dd>
                <span className="display block text-4xl text-berry md:text-5xl">{f.value[locale]}</span>
                <span className="mt-1 block text-sm text-ink-soft">{f.label[locale]}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">{t.meet}</p>
          <h2 className="display mt-3 text-4xl text-ink md:text-6xl">
            {t.team[0]} <em className="font-normal text-berry">{t.team[1]}</em>
          </h2>
        </div>
        <ul className={`mt-12 grid gap-5 sm:grid-cols-2 ${team.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {team.map((a) => (
            <li key={a.name} className="reveal flex flex-col rounded-[2rem] bg-white p-6 ring-1 ring-gold/25">
              <div
                aria-hidden="true"
                className="mt-2 flex h-20 w-20 items-center justify-center rounded-full bg-blush-soft font-display text-2xl text-berry ring-4 ring-gold/50 ring-offset-4 ring-offset-white"
              >
                {a.initials}
              </div>
              <h3 className="display mt-5 text-2xl text-ink">{a.name}</h3>
              <p className="text-sm font-semibold text-berry">{a.role[locale]}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{a.note[locale]}</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-deep">{t.knownFor}</p>
              <ul className="mt-2 space-y-1 text-sm text-ink">
                {a.knownFor[locale].map((k) => (
                  <li key={k} className="flex items-center gap-2">
                    <SparkIcon className="h-3 w-3 shrink-0 text-berry" />
                    {k}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                <span className="rounded-full bg-cream px-3 py-1 text-xs font-medium text-ink-soft">{t.years(a.years)}</span>
                {a.languages.map((l) => (
                  <span
                    key={l}
                    lang={l === "Polish" ? "pl" : undefined}
                    className={`rounded-full px-3 py-1 text-xs font-medium ${l === "Polish" ? "bg-berry text-ivory" : "bg-cream text-ink-soft"}`}
                  >
                    {languageNames[l][locale]}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-ink text-ivory">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:py-24">
          <div className="reveal">
            <p className="eyebrow !text-blush">{t.welcomeEyebrow}</p>
            <h2 className="display mt-3 text-4xl md:text-5xl" lang="pl">
              Witamy w {site.name}!
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ivory/85" lang="pl">
              Konsultacje, próbny makijaż i cały poranek ślubu możemy prowadzić po polsku. Mamie i babci też wszystko wytłumaczymy.
            </p>
            {locale === "en" ? (
              <p className="mt-3 text-sm italic text-ivory/60">
                Consultations, trials and the whole wedding morning can be in Polish. We will explain everything to mum and grandma too.
              </p>
            ) : null}
          </div>
          <div>
            <p className="eyebrow !text-blush">{t.studio}</p>
            <ul className="mt-4 grid gap-4 sm:grid-cols-3 md:grid-cols-1">
              {studio.map((s) => (
                <li key={s.title.en} className="reveal rounded-[1.5rem] bg-ivory/5 p-5 ring-1 ring-ivory/15">
                  <h3 className="display text-xl">{s.title[locale]}</h3>
                  <p className="mt-1 text-sm text-ivory/70">{s.body[locale]}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:py-28">
        <div className="reveal mx-auto grid max-w-6xl overflow-hidden rounded-[2.5rem] bg-blush-soft ring-1 ring-gold/30 md:grid-cols-[1fr_1.2fr]">
          <div className="relative min-h-64">
            <Photo name="product-tools-pink" alt={t.tools} sizes="(min-width: 768px) 45vw, 100vw" />
          </div>
          <div className="p-8 md:p-12">
            <h2 className="display text-3xl text-ink md:text-4xl">{t.hello}</h2>
            <p className="mt-3 text-ink-soft">{t.helloBody}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href={localize(bookHref, locale)} className="btn btn-primary">
                {t.book}
              </Link>
              <Link href={localize(plannerHref, locale)} className="btn btn-ghost">
                {t.plan}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
