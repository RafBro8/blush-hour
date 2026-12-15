import { menu } from "@/data/services";
import type { L } from "@/lib/i18n";
import { site } from "@/lib/site";

/**
 * DEMO BOOKING. On a real studio's site this step hands over to their own
 * booking tool (GlossGenius, Vagaro, Booksy or Square); nothing here is a real
 * calendar. Taken times are made up, but always the same for the same day, so
 * the demo looks lived in without changing on every visit.
 */

export type Bookable = { id: string; group: L; name: L; minutes: number; price: number };

/** Studio services: events, studio visits, lessons and the bridal trials. Wedding mornings go through the planner. */
const order = ["studio", "events", "lessons", "bridal"];
export const bookable: Bookable[] = [...menu]
  .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
  .flatMap((tab) =>
    tab.items
      .filter((i) => typeof i.price === "number" && i.minutes && (site.offersHair || !i.hair))
      .filter((i) => tab.id !== "bridal" || /trial/i.test(i.name.en))
      .map((i) => ({
        id: `${tab.id}-${i.name.en.toLowerCase().replace(/[^a-z]+/g, "-")}`,
        group: tab.id === "bridal" ? { en: "Bridal trials", pl: "Próby ślubne" } : tab.label,
        name: i.name,
        minutes: i.minutes as number,
        price: i.price as number,
      })),
  );

/** Studio hours for booking, in minutes after midnight. Saturday mornings are kept for weddings. */
const hours: Record<number, [number, number] | null> = {
  0: null,
  1: null,
  2: [600, 1140],
  3: [600, 1140],
  4: [600, 1140],
  5: [600, 1140],
  6: [720, 960],
};
export const STEP = 30;
/** Closed for the studio on these days (month-day), whatever the weekday. */
const holidays = ["12-24", "12-25", "12-31", "01-01", "07-04"];

export type Day = { key: string; date: Date; open: boolean; full: boolean };

/** A small stable hash, so "taken" times stay the same for the same day. */
function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

export const dayKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** The next two weeks, starting tomorrow. */
export function nextDays(todayKey: string, count = 14): Day[] {
  const [y, m, d] = todayKey.split("-").map(Number);
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(y, m - 1, d + 1 + i, 12);
    const key = dayKey(date);
    const open = hours[date.getDay()] !== null && !holidays.includes(key.slice(5));
    return { key, date, open, full: open && hash(key) % 9 === 0 };
  });
}

/** Start times on a day for a service of this length, each marked free or taken. */
export function slots(day: Day, minutes: number) {
  const h = hours[day.date.getDay()];
  if (!h) return [];
  const [open, close] = h;
  const out: { start: number; free: boolean }[] = [];
  for (let t = open; t + minutes <= close; t += STEP) {
    out.push({ start: t, free: !day.full && hash(`${day.key}-${t}`) % 10 > 3 });
  }
  return out;
}

export const isSaturday = (day: Day) => day.date.getDay() === 6;
