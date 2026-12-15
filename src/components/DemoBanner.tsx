import { site } from "@/lib/site";

/** Says plainly that this is a demo, on every page. */
export function DemoBanner() {
  return (
    <div className="bg-ink px-4 print:hidden py-2 text-center text-[0.78rem] leading-snug text-ivory/85">
      <span className="mr-2 inline-block rounded-full bg-blush px-2 py-0.5 text-[0.68rem] font-semibold uppercase tracking-wider text-ink">
        Demo site
      </span>
      {site.name} is a fictional studio.{" "}
      <a href={site.credit.href} className="underline decoration-blush/60 underline-offset-2 hover:text-white">
        {site.credit.label}
      </a>
    </div>
  );
}
