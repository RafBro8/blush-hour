import { SparkIcon } from "@/components/Icons";
import type { L, Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

const words: { word: L; hair?: boolean }[] = [
  { word: { en: "Bridal makeup", pl: "Makijaż ślubny" } },
  { word: { en: "Soft glam", pl: "Soft glam" } },
  { word: { en: "Full glam", pl: "Full glam" } },
  { word: { en: "Airbrush", pl: "Aerograf" } },
  { word: { en: "Lashes", pl: "Rzęsy" } },
  { word: { en: "Bridal hair", pl: "Fryzury ślubne" }, hair: true },
  { word: { en: "Lessons", pl: "Lekcje makijażu" } },
  { word: { en: "Gift cards", pl: "Bony podarunkowe" } },
];

/** A slow ribbon of everything the studio does: the one band of full colour on the page. */
export function Ribbon({ locale }: { locale: Locale }) {
  const list = words.filter((w) => site.offersHair || !w.hair).map((w) => w.word[locale]);
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {list.map((w) => (
        <li key={w} className="flex items-center">
          <span className="display px-6 text-2xl italic md:text-3xl">{w}</span>
          <SparkIcon className="h-4 w-4 text-blush" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="overflow-hidden bg-berry py-4 text-ivory">
      <div className="animate-marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
