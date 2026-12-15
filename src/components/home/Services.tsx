import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";
import { Photo } from "@/components/Photo";
import { services } from "@/data/home";
import { money } from "@/data/prices";
import { site } from "@/lib/site";

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="reveal max-w-2xl">
        <p className="eyebrow">What we do</p>
        <h2 className="display mt-3 text-4xl text-ink md:text-6xl">
          Makeup first. <em className="font-normal text-berry">Always.</em>
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          Skin that looks like skin, lashes that stay put and colour chosen for your face, not a trend.
          {site.offersHair ? " Our stylists finish the look with hair, so you only book one team." : ""}
        </p>
      </div>

      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {services.map((s) => (
          <li
            key={s.title}
            className="reveal group overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_50px_-34px_rgb(42_27_34/0.5)] ring-1 ring-gold/20"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Photo
                name={s.photo}
                alt={s.alt}
                sizes="(min-width: 768px) 33vw, 100vw"
                position={s.position}
                className="transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-ivory/95 px-3 py-1 text-xs font-semibold text-ink shadow">
                from {money(s.from)}
              </span>
            </div>
            <div className="p-6">
              <h3 className="display text-2xl text-ink">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{s.body}</p>
              {s.hair && site.offersHair ? (
                <p className="mt-4 inline-flex rounded-full bg-blush-soft px-3 py-1 text-xs font-semibold text-berry-deep">
                  Bridal hair available
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
      <Link href="/services" className="btn btn-ghost mt-10">
        See every service and price
        <ArrowIcon />
      </Link>
    </section>
  );
}
