"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Photo } from "@/components/Photo";
import { localize, plPlural, type Locale } from "@/lib/i18n";
import { useLookBoard } from "@/lib/lookboard";
import { bookHref, plannerHref } from "@/lib/site";
import { HeartIcon } from "./HeartButton";

/**
 * The floating Look board: appears once a look is saved, and opens as a side
 * panel with the saved looks and where to take them next.
 */
const words = {
  en: {
    button: "My Look board",
    title: "Your Look board",
    count: (n: number) => `${n} ${n === 1 ? "look" : "looks"} you love`,
    close: "Close the Look board",
    empty: "Nothing saved yet. Tap the heart on any look you love.",
    remove: (t: string) => `Remove ${t}`,
    note: "Your saved looks go with your booking or your wedding-morning plan, so your artist sees them before you sit down. They are kept on this device only.",
    book: "Book with these looks",
    plan: "Plan my wedding morning",
    clear: "Clear my Look board",
  },
  pl: {
    button: "Moja tablica",
    title: "Twoja tablica inspiracji",
    count: (n: number) => `${n} ${plPlural(n, "ulubiony makijaż", "ulubione makijaże", "ulubionych makijaży")}`,
    close: "Zamknij tablicę inspiracji",
    empty: "Nic tu jeszcze nie ma. Kliknij serce przy makijażu, który Ci się podoba.",
    remove: (t: string) => `Usuń: ${t}`,
    note: "Zapisane makijaże dołączymy do rezerwacji albo planu poranka ślubu, więc zobaczymy je, zanim usiądziesz na fotelu. Zostają tylko na tym urządzeniu.",
    book: "Zarezerwuj z tymi makijażami",
    plan: "Zaplanuj poranek ślubu",
    clear: "Wyczyść tablicę",
  },
};

export function LookBoard({ locale }: { locale: Locale }) {
  const t = words[locale];
  const board = useLookBoard();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const count = board.looks.length;

  useEffect(() => {
    if (!open) return;
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const trigger = button.current;
    return () => {
      window.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      {count > 0 ? (
        <button
          ref={button}
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          className="fixed bottom-[5.5rem] right-4 z-40 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-ink py-2 pl-3 pr-5 text-sm font-semibold text-ivory shadow-[0_18px_40px_-14px_rgb(42_27_34/0.75)] md:bottom-8 md:right-8"
        >
          <span className="flex h-8 min-w-8 items-center justify-center gap-1 rounded-full bg-berry px-2 text-xs">
            <HeartIcon filled className="h-3.5 w-3.5 text-blush" />
            {count}
          </span>
          {t.button}
        </button>
      ) : null}

      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[65] bg-ink/40 backdrop-blur-[2px] transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={t.title}
        tabIndex={-1}
        inert={!open}
        className={`fixed inset-y-0 right-0 z-[66] flex w-full max-w-md flex-col bg-ivory shadow-2xl transition-[transform,visibility] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] focus:outline-none ${
          open ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-gold/30 px-6 py-5">
          <div>
            <p className="eyebrow">{t.title}</p>
            <p className="display mt-1 text-2xl text-ink">{t.count(count)}</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t.close}
            className="flex h-11 w-11 items-center justify-center rounded-full text-3xl leading-none text-ink-soft hover:bg-blush-soft"
          >
            &times;
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
          {count === 0 ? (
            <p className="text-ink-soft">{t.empty}</p>
          ) : (
            <ul className="grid grid-cols-2 gap-3">
              {board.looks.map((l) => (
                <li key={l.id} className="relative">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                    <Photo name={l.photo} alt={l.alt[locale]} sizes="200px" position={l.position ?? "50% 25%"} />
                  </div>
                  <p className="mt-1.5 text-xs font-semibold text-ink">{l.title[locale]}</p>
                  <button
                    type="button"
                    onClick={() => board.remove(l.id)}
                    aria-label={t.remove(l.title[locale])}
                    className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/90 text-xl leading-none text-ink shadow"
                  >
                    &times;
                  </button>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-6 text-sm text-ink-soft">{t.note}</p>
        </div>

        <div className="grid gap-3 border-t border-gold/30 px-6 py-5">
          <Link href={localize(bookHref, locale)} className="btn btn-primary" onClick={() => setOpen(false)}>
            {t.book}
          </Link>
          <Link href={localize(plannerHref, locale)} className="btn btn-ghost" onClick={() => setOpen(false)}>
            {t.plan}
          </Link>
          {count > 0 ? (
            <button type="button" onClick={board.clear} className="text-sm font-semibold text-ink-soft underline underline-offset-4">
              {t.clear}
            </button>
          ) : null}
        </div>
      </div>
    </>
  );
}
