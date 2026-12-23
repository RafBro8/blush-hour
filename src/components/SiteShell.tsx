import type { ReactNode } from "react";
import { DM_Sans, Fraunces } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { DemoBanner } from "@/components/DemoBanner";
import { MobileBar } from "@/components/MobileBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { LANG_KEY, type Locale } from "@/lib/i18n";

// Display serif with a soft, warm optical size; self-hosted by next/font, so
// visitors never make a request to Google.
//
// `subsets` only picks which files are preloaded. The Polish letters (latin-ext)
// are still in the stylesheet and download when a page uses them, so they are
// not preloaded: with them, six font files (about 550 KB) competed with the
// hero photo on a slow phone connection.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
});

// Friendly, very readable sans for everything else.
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

/**
 * English by default. A browser whose first language is Polish opens /pl on a
 * visit to the home page, unless the visitor picked a language with the
 * EN | PL switch during this visit. Only the home page redirects.
 */
const polishFirst = `try{if(location.pathname==="/"&&sessionStorage.getItem("${LANG_KEY}")!=="en"&&/^pl\\b/i.test((navigator.languages||[navigator.language])[0]||""))location.replace("/pl"+location.search+location.hash)}catch(e){}`;

/** The page around every page: one per language, so each is served with the right lang attribute. */
export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="min-h-dvh">
        {locale === "en" ? <script dangerouslySetInnerHTML={{ __html: polishFirst }} /> : null}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-berry focus:px-4 focus:py-2 focus:text-white"
        >
          {locale === "pl" ? "Przejdź do treści" : "Skip to content"}
        </a>
        <DemoBanner locale={locale} />
        <SiteHeader locale={locale} />
        {children}
        <SiteFooter locale={locale} />
        <MobileBar locale={locale} />
        {/* Anonymous visit counts (no cookies) to measure interest in the demo.
            Only on Vercel: local runs and tests have no counting script. */}
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  );
}
