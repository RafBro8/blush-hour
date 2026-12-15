"use client";

import { usePathname } from "next/navigation";
import { LANG_KEY, otherLanguage, type Locale } from "@/lib/i18n";

/**
 * EN | PL. Goes to the same page in the other language and remembers the
 * choice for this visit, so the home page stops sending Polish browsers to
 * /pl once someone picks English. A plain link: the two languages have
 * separate page shells, so the switch is a full page load anyway.
 */
export function LanguageSwitch({ locale, className = "" }: { locale: Locale; className?: string }) {
  const pathname = usePathname();
  const other: Locale = locale === "en" ? "pl" : "en";
  const href = otherLanguage(pathname, locale);
  const remember = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Choices made on the page (a booking, a wedding-morning plan) live in the
    // query and the anchor, and both mean the same in either language.
    e.currentTarget.href = `${href}${window.location.search}${window.location.hash}`;
    try {
      sessionStorage.setItem(LANG_KEY, other);
    } catch {
      // Storage blocked: the switch still works, it just is not remembered.
    }
  };
  const item = (code: Locale) =>
    code === locale ? (
      <span aria-current="true" className="inline-flex min-h-11 items-center px-1 text-ink">
        {code.toUpperCase()}
      </span>
    ) : (
      <a
        href={href}
        hrefLang={code}
        lang={code}
        onClick={remember}
        className="inline-flex min-h-11 items-center px-1 text-ink-soft underline-offset-4 hover:text-berry hover:underline"
        aria-label={code === "pl" ? "Polski" : "English"}
      >
        {code.toUpperCase()}
      </a>
    );
  return (
    <div
      role="group"
      className={`flex items-center gap-0.5 text-sm font-semibold ${className}`}
      aria-label={locale === "pl" ? "Język" : "Language"}
    >
      {item("en")}
      <span aria-hidden="true" className="text-gold">
        |
      </span>
      {item("pl")}
    </div>
  );
}
