import { Photo } from "@/components/Photo";
import { looks as all } from "@/data/home";
import { site } from "@/lib/site";

/** A slow filmstrip of finished looks. Becomes the doorway to the gallery once it is built. */
export function Looks() {
  const looks = all.filter((l) => site.offersHair || !l.hair);
  const strip = (hidden: boolean) => (
    <ul className="flex shrink-0 items-start gap-4 pr-4" aria-hidden={hidden || undefined}>
      {looks.map((l, i) => (
        <li key={l.photo} className={`relative w-56 shrink-0 overflow-hidden rounded-[1.5rem] md:w-64 ${i % 2 ? "mt-10" : ""}`}>
          <div className="relative aspect-[3/4]">
            <Photo name={l.photo} alt={hidden ? "" : l.alt} sizes="256px" position={l.position ?? "50% 25%"} />
          </div>
          <span className="absolute bottom-3 left-3 rounded-full bg-ivory/95 px-3 py-1 text-xs font-semibold text-ink">{l.label}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <section id="looks" className="overflow-hidden py-20 md:py-28">
      <div className="reveal mx-auto flex max-w-6xl flex-col gap-4 px-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Looks from the chair</p>
          <h2 className="display mt-3 text-4xl text-ink md:text-6xl">
            Soft, bold, <em className="font-normal text-berry">or somewhere in between.</em>
          </h2>
        </div>
        <p className="max-w-xs text-ink-soft">Every face is different. Every look starts with a conversation about yours.</p>
      </div>
      <div className="mt-12 flex w-max animate-filmstrip hover:[animation-play-state:paused]">
        {strip(false)}
        {strip(true)}
      </div>
    </section>
  );
}
