import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";
import { lipShades } from "@/data/tryon";
import { localize, type Locale } from "@/lib/i18n";

const words = {
  en: {
    eyebrow: "Live try-on",
    title: ["Try a colour", "on your own face."],
    lead: "Lip colours and blush, live in your phone camera. Nothing is uploaded, and the look you pick comes with your booking.",
    button: "Open the mirror",
  },
  pl: {
    eyebrow: "Przymierz na żywo",
    title: ["Przymierz kolor", "na własnej twarzy."],
    lead: "Kolory szminek i róże, na żywo w aparacie telefonu. Nic nie jest wysyłane, a kolory, które wybierzesz, dołączymy do Twojej rezerwacji.",
    button: "Otwórz lusterko",
  },
};

/** A light pointer to the live try-on: the full mirror lives on its own page. */
export function TryOnTeaser({ locale }: { locale: Locale }) {
  const t = words[locale];
  return (
    <section className="px-5 pb-20 md:pb-28">
      <div className="reveal mx-auto flex max-w-6xl flex-col gap-6 rounded-[2.5rem] bg-blush-soft p-8 ring-1 ring-gold/30 md:flex-row md:items-center md:gap-10 md:p-12">
        <ul className="flex shrink-0 -space-x-3" aria-hidden="true">
          {lipShades.map((s) => (
            <li key={s.name} className="h-12 w-12 rounded-full ring-4 ring-blush-soft md:h-14 md:w-14" style={{ backgroundColor: s.hex }} />
          ))}
        </ul>
        <div className="md:flex-1">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="display mt-2 text-3xl text-ink md:text-4xl">
            {t.title[0]} <em className="font-normal text-berry">{t.title[1]}</em>
          </h2>
          <p className="mt-2 max-w-lg text-ink-soft">{t.lead}</p>
        </div>
        <Link href={localize("/try-on", locale)} className="btn btn-primary shrink-0">
          {t.button}
          <ArrowIcon />
        </Link>
      </div>
    </section>
  );
}
