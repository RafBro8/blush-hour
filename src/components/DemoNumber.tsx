import type { Locale } from "@/lib/i18n";

/**
 * Said next to the call and text buttons, because a number on a business site
 * is the one detail a visitor acts on without reading the demo banner. 555-01xx
 * numbers are reserved for fiction, so nothing rings anywhere.
 */
export function DemoNumber({ locale, className = "" }: { locale: Locale; className?: string }) {
  return (
    <p className={`text-xs text-ink-soft ${className}`}>
      {locale === "pl" ? "Numer demo: połączenia i SMS-y do nikogo nie trafią." : "Demo number: calls and texts do not reach anyone."}
    </p>
  );
}
