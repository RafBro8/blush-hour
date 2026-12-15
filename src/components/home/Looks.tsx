import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";
import { Photo } from "@/components/Photo";
import { looks as all } from "@/data/home";
import { localize, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

const words = {
  en: {
    eyebrow: "Looks from the chair",
    title: ["Soft, bold,", "or somewhere in between."],
    lead: "Every face is different. Every look starts with a conversation about yours.",
    link: "See the gallery and save your favourites",
  },
  pl: {
    eyebrow: "Prosto z fotela",
    title: ["Delikatnie, wyraziście", "albo coś pomiędzy."],
    lead: "Każda twarz jest inna. Każdy makijaż zaczynamy od rozmowy o Twojej.",
    link: "Zobacz galerię i zapisz ulubione",
  },
};

/** A slow filmstrip of finished looks: the doorway to the gallery. */
export function Looks({ locale }: { locale: Locale }) {
  const t = words[locale];
  const looks = all.filter((l) => site.offersHair || !l.hair);
  const strip = (hidden: boolean) => (
    <ul className="flex shrink-0 items-start gap-4 pr-4" aria-hidden={hidden || undefined}>
      {looks.map((l, i) => (
        <li key={l.photo} className={`relative w-56 shrink-0 overflow-hidden rounded-[1.5rem] md:w-64 ${i % 2 ? "mt-10" : ""}`}>
          <div className="relative aspect-[3/4]">
            <Photo name={l.photo} alt={hidden ? "" : l.alt[locale]} sizes="256px" position={l.position ?? "50% 25%"} />
          </div>
          <span className="absolute bottom-3 left-3 rounded-full bg-ivory/95 px-3 py-1 text-xs font-semibold text-ink">
            {l.label[locale]}
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <section id="looks" className="overflow-hidden py-20 md:py-28">
      <div className="reveal mx-auto flex max-w-6xl flex-col gap-4 px-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="display mt-3 text-4xl text-ink md:text-6xl">
            {t.title[0]} <em className="font-normal text-berry">{t.title[1]}</em>
          </h2>
        </div>
        <div className="max-w-xs">
          <p className="text-ink-soft">{t.lead}</p>
          <Link
            href={localize("/gallery", locale)}
            className="mt-3 inline-flex items-center gap-2 font-semibold text-berry underline-offset-4 hover:underline"
          >
            {t.link}
            <ArrowIcon />
          </Link>
        </div>
      </div>
      <div className="mt-12 flex w-max animate-filmstrip hover:[animation-play-state:paused]">
        {strip(false)}
        {strip(true)}
      </div>
    </section>
  );
}
