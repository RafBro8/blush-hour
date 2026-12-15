import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

/** Says plainly that this is a demo, on every page. */
export function DemoBanner({ locale }: { locale: Locale }) {
  const pl = locale === "pl";
  return (
    <div className="bg-ink px-4 print:hidden py-2 text-center text-[0.78rem] leading-snug text-ivory/85">
      <span className="mr-2 inline-block rounded-full bg-blush px-2 py-0.5 text-[0.68rem] font-semibold uppercase tracking-wider text-ink">
        {pl ? "Strona demo" : "Demo site"}
      </span>
      {pl ? `${site.name} to fikcyjne studio.` : `${site.name} is a fictional studio.`}{" "}
      <a href={site.credit.href} className="underline decoration-blush/60 underline-offset-2 hover:text-white">
        {pl ? site.pl.credit : site.credit.label}
      </a>
    </div>
  );
}
