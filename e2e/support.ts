import { expect, type Page } from "@playwright/test";

export const SITE = "https://blush-hour.vercel.app";

/** Every page, in both languages, with the start of its main heading. */
export const PAGES = [
  { en: "/", pl: "/pl", h1: { en: /^Your glow,/, pl: /^Twój blask,/ } },
  { en: "/services", pl: "/pl/uslugi", h1: { en: /^Every look,/, pl: /^Wszystkie usługi,/ } },
  { en: "/bridal", pl: "/pl/sluby", h1: { en: /^Your wedding morning,/, pl: /^Poranek ślubu/ } },
  { en: "/gallery", pl: "/pl/galeria", h1: { en: /^Find the look/, pl: /^Znajdź makijaż,/ } },
  { en: "/try-on", pl: "/pl/przymierz", h1: { en: /^Try a colour/, pl: /^Przymierz kolor,/ } },
  { en: "/about", pl: "/pl/o-nas", h1: { en: /^We watch the clock,/, pl: /^Pilnujemy czasu,/ } },
  { en: "/book", pl: "/pl/rezerwacja", h1: { en: /^Your chair/, pl: /^Twój fotel/ } },
] as const;

/** The same pages as one list of single-language entries. */
export const ALL_PAGES = PAGES.flatMap((p) => [
  { path: p.en, lang: "en" as const, h1: p.h1.en },
  { path: p.pl, lang: "pl" as const, h1: p.h1.pl },
]);

/** Collects page errors and console errors so a test can assert there were none. */
export function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  return errors;
}

/**
 * The booking calendar shows the next two weeks, so booking tests pin today:
 * Monday 1 March 2027. Tomorrow is then Tuesday the 2nd, and Sunday the 7th
 * and Monday the 8th are closed. The demo calendar marks Saturday the 6th and
 * Thursday the 11th as fully booked.
 */
export async function pinToday(page: Page) {
  await page.clock.setFixedTime(new Date("2027-03-01T10:00:00"));
}

export async function expectNoSidewaysScroll(page: Page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
}

export const isPhone = (page: Page) => (page.viewportSize()?.width ?? 1000) < 640;

/** Puts looks on the Look board before the page loads, as if saved on an earlier visit. */
export async function seedLookBoard(page: Page, ids: string[]) {
  await page.addInitScript((value) => window.localStorage.setItem("bh-lookboard", value), JSON.stringify(ids));
}

/** Saves try-on colours before the page loads, as if chosen on an earlier visit. */
export async function seedTryOn(page: Page, look: { lip: string | null; blush: string | null }) {
  await page.addInitScript((value) => window.localStorage.setItem("bh-tryon-look", value), JSON.stringify(look));
}
