/**
 * English lives at the root, Polish under /pl with Polish addresses.
 *
 * `polishPaths` is the one list of Polish pages: the menu, the EN | PL switch
 * and the hreflang alternates all read it, so a page joins the Polish site by
 * being added here (and getting its page file under app/(pl)/pl).
 */
export type Locale = "en" | "pl";
/** A value in both languages. */
export type L<T = string> = Record<Locale, T>;

export const polishPaths: Partial<Record<string, string>> = {
  "/": "/pl",
  "/services": "/pl/uslugi",
  "/bridal": "/pl/sluby",
};

/** Every Polish address once the whole site is translated, for reference while it is built. */
export const plannedPolishPaths = {
  "/": "/pl",
  "/services": "/pl/uslugi",
  "/bridal": "/pl/sluby",
  "/gallery": "/pl/galeria",
  "/try-on": "/pl/przymierz",
  "/about": "/pl/o-nas",
  "/book": "/pl/rezerwacja",
} as const;

function split(href: string) {
  const i = href.search(/[?#]/);
  return i === -1 ? [href, ""] : [href.slice(0, i), href.slice(i)];
}

/**
 * The address of a page in a language, keeping ?query and #hash. A page with
 * no Polish version yet stays English, so no link ever leads nowhere.
 */
export function localize(href: string, locale: Locale) {
  if (locale === "en" || !href.startsWith("/")) return href;
  const [path, rest] = split(href);
  const pl = polishPaths[path];
  return pl ? pl + rest : href;
}

/** The same page in the other language (the home page when it has no translation yet). */
export function otherLanguage(pathname: string, from: Locale) {
  if (from === "en") return polishPaths[pathname] ?? "/pl";
  const en = Object.entries(polishPaths).find(([, pl]) => pl === pathname)?.[0];
  return en ?? "/";
}

/** hreflang alternates for a page's metadata, given its English address. */
export function alternates(enPath: string, locale: Locale) {
  const pl = polishPaths[enPath];
  if (!pl) return undefined;
  return {
    canonical: locale === "pl" ? pl : enPath,
    languages: { en: enPath, pl, "x-default": enPath },
  };
}

/** Polish plural forms: 1 opinia, 2 opinie, 5 opinii, 22 opinie, 212 opinii. */
export function plPlural(n: number, one: string, few: string, many: string) {
  if (n === 1) return one;
  const tens = n % 100;
  const units = n % 10;
  return units >= 2 && units <= 4 && (tens < 12 || tens > 14) ? few : many;
}

/** 4.9 in English, 4,9 in Polish. */
export const decimal = (n: number, locale: Locale) => n.toLocaleString(locale === "pl" ? "pl-PL" : "en-US");

/** The key the EN | PL choice is kept under, for this visit only (sessionStorage). */
export const LANG_KEY = "bh-lang";
