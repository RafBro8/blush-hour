import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="print:hidden bg-ink pb-28 pt-16 text-ivory/75 md:pb-10">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="text-4xl">
            <Logo tone="dark" />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            {site.offersHair ? "Makeup first, hair too." : "Makeup, and only makeup."} A studio in {site.town}, {site.state}, travelling to
            wedding venues across the south-west suburbs.
          </p>
          <p className="mt-4 text-sm">
            <span className="text-blush">Mówimy po polsku.</span> We speak Polish.
          </p>
        </div>
        <div>
          <p className="eyebrow !text-blush">Visit</p>
          <dl className="mt-4 space-y-2 text-sm">
            {site.hours.map((h) => (
              <div key={h.days}>
                <dt className="font-semibold text-ivory">{h.days}</dt>
                <dd>{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <p className="eyebrow !text-blush">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={site.phoneHref} className="hover:text-white">
                {site.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-6xl px-5">
        <div className="gold-rule opacity-40" />
        <div className="mt-6 flex flex-col gap-3 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="mr-2 rounded-full border border-blush/50 px-2 py-0.5 font-semibold uppercase tracking-wider text-blush">
              Demo site
            </span>
            {site.name} is a fictional business. Photos from Unsplash.
          </p>
          <a href={site.credit.href} className="font-semibold text-ivory hover:text-blush">
            {site.credit.label}
          </a>
        </div>
      </div>
    </footer>
  );
}
