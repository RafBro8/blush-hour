import { TryOn } from "@/components/tryon/TryOn";
import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export const tryOnMeta = {
  en: {
    title: `Live Makeup Try-On: Lip Colour & Blush | ${site.name}`,
    description: `Try lip colours and blush on your own face, live, with your phone camera, then book with the look you like. Nothing is uploaded. ${site.name}, ${site.town}.`,
  },
  pl: {
    title: `Przymierzalnia makijażu na żywo: szminka i róż | ${site.name}`,
    description: `Przymierz kolory szminki i różu na własnej twarzy, na żywo, kamerą telefonu, a potem zarezerwuj wizytę z wybranym makijażem. Nic nie jest wysyłane. ${site.name}, Orland Park.`,
  },
};

const words = {
  en: {
    eyebrow: "Live try-on",
    title: ["Try a colour", "before you sit down."],
    lead: "Lip colours and blush on your own face, live. Found one you like? Book with it, and your artist will have it ready. Works best in daylight, facing a window.",
    note: "The try-on is a guide, not a promise: screens and light change how colour looks. Your artist matches the real shade to your skin in the chair.",
  },
  pl: {
    eyebrow: "Przymierzalnia na żywo",
    title: ["Przymierz kolor,", "zanim usiądziesz na fotelu."],
    lead: "Szminka i róż na Twojej twarzy, na żywo. Coś Ci się spodobało? Zarezerwuj wizytę z tym kolorem, a będziemy go mieć pod ręką. Najlepiej działa w świetle dziennym, twarzą do okna.",
    note: "Przymierzalnia to podpowiedź, nie obietnica: ekran i światło zmieniają wygląd koloru. Na fotelu dobierzemy prawdziwy odcień do Twojej skóry.",
  },
};

/** The live try-on page, in either language. */
export function TryOnView({ locale }: { locale: Locale }) {
  const t = words[locale];
  return (
    <main id="main">
      <section className="relative overflow-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-blush/40 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-10 md:pt-16">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="display mt-3 text-5xl text-ink md:text-7xl">
            {t.title[0]} <em className="font-normal text-berry">{t.title[1]}</em>
          </h1>
          <p className="mt-4 max-w-xl text-lg text-ink-soft">{t.lead}</p>
          <div className="mt-10">
            <TryOn locale={locale} />
          </div>
          <p className="mt-10 max-w-2xl text-sm text-ink-soft">{t.note}</p>
        </div>
      </section>
    </main>
  );
}
