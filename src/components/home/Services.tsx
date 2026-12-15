import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";
import { Photo } from "@/components/Photo";
import { services } from "@/data/home";
import { money } from "@/data/prices";
import { localize, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

const words = {
  en: {
    eyebrow: "What we do",
    title: ["Makeup first.", "Always."],
    lead: "Skin that looks like skin, lashes that stay put and colour chosen for your face, not a trend.",
    hair: " Our stylists finish the look with hair, so you only book one team.",
    from: "from",
    hairBadge: "Bridal hair available",
    all: "See every service and price",
  },
  pl: {
    eyebrow: "Co robimy",
    title: ["Makijaż na pierwszym miejscu.", "Zawsze."],
    lead: "Skóra, która wygląda jak skóra, rzęsy, które zostają na miejscu, i kolory dobrane do Twojej twarzy, a nie do mody.",
    hair: " Nasze stylistki dopełniają całość fryzurą, więc rezerwujesz jeden zespół.",
    from: "od",
    hairBadge: "Także fryzura ślubna",
    all: "Zobacz wszystkie usługi i ceny",
  },
};

export function Services({ locale }: { locale: Locale }) {
  const t = words[locale];
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="reveal max-w-2xl">
        <p className="eyebrow">{t.eyebrow}</p>
        <h2 className="display mt-3 text-4xl text-ink md:text-6xl">
          {t.title[0]} <em className="font-normal text-berry">{t.title[1]}</em>
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          {t.lead}
          {site.offersHair ? t.hair : ""}
        </p>
      </div>

      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {services.map((s) => (
          <li
            key={s.photo}
            className="reveal group overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_50px_-34px_rgb(42_27_34/0.5)] ring-1 ring-gold/20"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Photo
                name={s.photo}
                alt={s.alt[locale]}
                sizes="(min-width: 768px) 33vw, 100vw"
                position={s.position}
                className="transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-ivory/95 px-3 py-1 text-xs font-semibold text-ink shadow">
                {t.from} {money(s.from, locale)}
              </span>
            </div>
            <div className="p-6">
              <h3 className="display text-2xl text-ink">{s.title[locale]}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{s.body[locale]}</p>
              {s.hair && site.offersHair ? (
                <p className="mt-4 inline-flex rounded-full bg-blush-soft px-3 py-1 text-xs font-semibold text-berry-deep">{t.hairBadge}</p>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
      <Link href={localize("/services", locale)} className="btn btn-ghost mt-10">
        {t.all}
        <ArrowIcon />
      </Link>
    </section>
  );
}
