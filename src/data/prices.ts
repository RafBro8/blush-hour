/**
 * DEMO PRICES AND TIMINGS. Shown on the services page and used by the
 * wedding-morning planner. A real studio replaces these numbers; nothing else
 * needs to change. Local bridal makeup averaged about $300 in December 2026
 * (Zola, south-west suburbs).
 */
export const prices = {
  bridalMakeup: 225,
  bridalHair: 175,
  partyMakeup: 115,
  partyHair: 95,
  flowerGirlMakeup: 40,
  flowerGirlHair: 50,
  airbrush: 35,
  lashes: 20,
  trial: 125,
  hairTrial: 95,
  softGlam: 90,
  fullGlam: 115,
  lesson: 150,
  travelFrom: 50,
  /** Per team member, when the team has to arrive before earlyBefore. */
  earlyStart: 40,
} as const;

/** Minutes in the chair, used to build the wedding-morning timeline. */
export const minutes = {
  bridalMakeup: 75,
  bridalHair: 60,
  partyMakeup: 45,
  partyHair: 45,
  flowerGirlMakeup: 15,
  flowerGirlHair: 25,
  lashes: 5,
  /** Setting up before the first chair. */
  setup: 20,
  /** Touch-ups, dress, veil and getting-ready photos before the ready-by time. */
  finish: 30,
  /** The most one artist works in a morning before the planner adds a second. */
  perArtist: 240,
} as const;

/** Team arrivals before this time (minutes after midnight) add the early-start fee. 7:00 am. */
export const earlyBefore = 7 * 60;

/** Travel fee by venue town. null means "quoted when you enquire". */
export const travel: { town: string; fee: number | null }[] = [
  { town: "Orland Park", fee: 0 },
  { town: "Tinley Park", fee: 50 },
  { town: "Palos Heights", fee: 50 },
  { town: "Palos Hills", fee: 50 },
  { town: "Orland Hills", fee: 50 },
  { town: "Mokena", fee: 50 },
  { town: "Bridgeview", fee: 60 },
  { town: "New Lenox", fee: 60 },
  { town: "Hickory Creek", fee: 60 },
  { town: "Frankfort", fee: 60 },
  { town: "Lemont", fee: 60 },
  { town: "Chicago", fee: 95 },
  { town: "Somewhere else", fee: null },
];

/** Town names stay as they are in Polish; only the catch-all needs words. */
export const townName = (town: string, locale: "en" | "pl" = "en") =>
  locale === "pl" && town === "Somewhere else" ? "Inna miejscowość" : town;

/** $1,770 in English; 1770 $ in Polish, where the currency follows the number. */
export const money = (n: number, locale: "en" | "pl" = "en") =>
  locale === "pl" ? `${n.toLocaleString("pl-PL")}\u00a0$` : `$${n.toLocaleString("en-US")}`;
