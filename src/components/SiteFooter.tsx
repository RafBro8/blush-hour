import Link from "next/link";
import { localize, type Locale } from "@/lib/i18n";
import { nav, site } from "@/lib/site";
import { Logo } from "./Logo";

export function SiteFooter({ locale }: { locale: Locale }) {
  const pl = locale === "pl";
  const hours = pl ? site.pl.hours : site.hours;
  return (
    <footer className="print:hidden bg-ink pb-28 pt-16 text-ivory/75 md:pb-10">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href={localize("/", locale)} className="text-4xl">
            <Logo tone="dark" />
          </Link>
          {pl ? (
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              {site.offersHair ? "Przede wszystkim makijaż, do tego fryzury." : "Makijaż i tylko makijaż."} Studio w Orland Parku w stanie{" "}
              {site.pl.state}, z dojazdem na śluby w całej południowo-zachodniej części przedmieść Chicago.
            </p>
          ) : (
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              {site.offersHair ? "Makeup first, hair too." : "Makeup, and only makeup."} A studio in {site.town}, {site.state}, travelling
              to wedding venues across the south-west suburbs.
            </p>
          )}
          <p className="mt-4 text-sm">
            {pl ? (
              <>
                <span className="text-blush">Mówimy po polsku</span> i po angielsku.
              </>
            ) : (
              <>
                <span lang="pl" className="text-blush">
                  Mówimy po polsku.
                </span>{" "}
                We speak Polish.
              </>
            )}
          </p>
        </div>
        <div>
          <p className="eyebrow !text-blush">{pl ? "Odwiedź nas" : "Visit"}</p>
          <dl className="mt-4 space-y-2 text-sm">
            {hours.map((h) => (
              <div key={h.days}>
                <dt className="font-semibold text-ivory">{h.days}</dt>
                <dd>{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <p className="eyebrow !text-blush">{pl ? "Na skróty" : "Explore"}</p>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={localize(item.href, locale)} className="hover:text-white">
                  {item.label[locale]}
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
        <p className="mb-6 text-sm text-ivory">
          {pl ? "Chcesz taką stronę dla swojej firmy?" : "Want a site like this for your business?"}{" "}
          <a
            href={pl ? "https://goodlookingdigital.com/pl/kontakt" : "https://goodlookingdigital.com/contact"}
            className="font-semibold text-blush underline decoration-blush/50 underline-offset-4 hover:text-white"
          >
            {pl ? "Porozmawiaj z Good Looking Digital" : "Talk to Good Looking Digital"}
          </a>
        </p>
        <div className="gold-rule opacity-40" />
        <div className="mt-6 flex flex-col gap-3 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="mr-2 rounded-full border border-blush/50 px-2 py-0.5 font-semibold uppercase tracking-wider text-blush">
              {pl ? "Strona demo" : "Demo site"}
            </span>
            {pl ? `${site.name} to fikcyjna firma, a ` : `${site.name} is a fictional business, and `}
            <span className="whitespace-nowrap">{site.phone}</span>
            {pl
              ? " to numer demo. Zdjęcia z Unsplash. Wizyty liczymy anonimowo, bez plików cookie."
              : " is a demo number. Photos from Unsplash. Visits are counted anonymously, with no cookies."}
          </p>
          <a href={site.credit.href} className="font-semibold text-ivory hover:text-blush">
            {pl ? site.pl.credit : site.credit.label}
          </a>
        </div>
      </div>
    </footer>
  );
}
