/**
 * DEMO PRICES. Shown as "from" prices on the home page and used by the
 * wedding-morning planner (stage 2). A real studio replaces these numbers;
 * nothing else needs to change. Local bridal makeup averaged about $300 in
 * December 2026 (Zola, south-west suburbs).
 */
export const prices = {
  bridalMakeup: 225,
  bridalHair: 175,
  partyMakeup: 115,
  partyHair: 95,
  airbrush: 35,
  lashes: 20,
  trial: 125,
  softGlam: 90,
  fullGlam: 115,
  lesson: 150,
  travelFrom: 50,
} as const;

export const money = (n: number) => `$${n.toLocaleString("en-US")}`;
