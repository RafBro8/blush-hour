import { SparkIcon } from "@/components/Icons";
import { site } from "@/lib/site";

const words = ["Bridal makeup", "Soft glam", "Full glam", "Airbrush", "Lashes", "Bridal hair", "Lessons", "Gift cards"];

/** A slow ribbon of everything the studio does: the one band of full colour on the page. */
export function Ribbon() {
  const list = words.filter((w) => site.offersHair || !w.includes("hair"));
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
