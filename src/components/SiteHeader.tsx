"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { localize, type Locale } from "@/lib/i18n";
import { bookHref, nav, site } from "@/lib/site";
import { LanguageSwitch } from "./LanguageSwitch";
import { CloseIcon, MenuIcon, PhoneIcon } from "./Icons";
import { Logo } from "./Logo";

const words = {
  en: { book: "Book now", open: "Open menu", close: "Close menu", menu: "Menu", mobile: "Mobile", main: "Main", hours: "Opening hours" },
  pl: {
    book: "Zarezerwuj",
    open: "Otwórz menu",
    close: "Zamknij menu",
    menu: "Menu",
    mobile: "Menu mobilne",
    main: "Menu główne",
    hours: "Godziny otwarcia",
  },
};

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = words[locale];
  const home = localize("/", locale);
  const hours = locale === "pl" ? site.pl.hours : site.hours;
  const [open, setOpen] = useState(false);

  // Lock the page behind the open menu, and close it with Escape.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // The menu is a sibling of the header, not a child: the header's backdrop
  // blur makes it the containing block for fixed children, which clipped a
  // full-screen menu to the header's own height.
  return (
    <>
      <header className="sticky top-0 z-40 print:hidden border-b border-gold/25 bg-ivory/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:h-[4.5rem]">
          <Link href={home} className="text-[1.7rem] md:text-[1.9rem]" onClick={() => setOpen(false)}>
            <Logo />
          </Link>

          <nav aria-label={t.main} className="hidden lg:block">
            <ul className="flex items-center gap-6 text-[0.92rem] xl:gap-7 font-medium text-ink-soft">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={localize(item.href, locale)} className="relative whitespace-nowrap py-2 transition-colors hover:text-berry">
                    {item.label[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitch locale={locale} className="mr-1 md:mr-0 md:px-2" />
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 whitespace-nowrap px-3 text-sm font-semibold text-ink hover:text-berry md:inline-flex lg:hidden xl:inline-flex"
            >
              <PhoneIcon className="h-4 w-4" />
              {site.phone}
            </a>
            <Link href={localize(bookHref, locale)} className="btn btn-primary hidden !min-h-11 sm:inline-flex">
              {t.book}
            </Link>
            <button
              type="button"
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-blush-soft lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="sr-only">{t.open}</span>
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t.menu}
          className="fixed inset-0 z-[45] overflow-y-auto bg-ivory px-6 pb-28 lg:hidden"
        >
          <div className="-mx-1 flex h-16 items-center justify-between md:h-[4.5rem]">
            <Link href={home} className="text-[1.7rem]" onClick={() => setOpen(false)}>
              <Logo />
            </Link>
            <button
              type="button"
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-blush-soft"
              onClick={() => setOpen(false)}
            >
              <span className="sr-only">{t.close}</span>
              <CloseIcon />
            </button>
          </div>
          <nav aria-label={t.mobile} className="mt-2">
            <ul className="divide-y divide-gold/25">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={localize(item.href, locale)}
                    onClick={() => setOpen(false)}
                    className="display flex items-center justify-between py-4 text-3xl text-ink"
                  >
                    {item.label[locale]}
                    <span aria-hidden="true" className="text-lg text-gold">
                      &rarr;
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-8 rounded-3xl bg-blush-soft p-5 text-sm text-ink-soft">
            <p className="font-semibold text-ink">{t.hours}</p>
            <dl className="mt-2 space-y-1">
              {hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4">
                  <dt>{h.days}</dt>
                  <dd className="text-right">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      ) : null}
    </>
  );
}
