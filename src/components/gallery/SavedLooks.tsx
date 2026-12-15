"use client";

import Link from "next/link";
import { Photo } from "@/components/Photo";
import { localize, type Locale } from "@/lib/i18n";
import { useLookBoard } from "@/lib/lookboard";
import { blushHex, describeLook, lipHex, useTryOnLook } from "@/lib/tryonLook";

const words = {
  en: {
    tip: ["Tip: heart the looks you love in the ", "gallery", ", or ", "try a colour on", ", and they come with your message."],
    from: "From the try-on:",
    remove: "Remove",
    board: (n: number) => `Your Look board comes too (${n})`,
  },
  pl: {
    tip: ["Wskazówka: polub ulubione makijaże w ", "galerii", " albo ", "przymierz kolor", ", a dołączymy je do wiadomości."],
    from: "Z przymierzalni:",
    remove: "Usuń",
    board: (n: number) => `Twoja tablica inspiracji też (${n})`,
  },
};

/** The Look board and the try-on colours inside a form: both travel with the message. */
export function SavedLooks({ tone = "light", locale = "en" }: { tone?: "light" | "dark"; locale?: Locale }) {
  const t = words[locale];
  const board = useLookBoard();
  const tryOn = useTryOnLook();
  const dark = tone === "dark";
  const muted = dark ? "text-ivory/75" : "text-ink-soft";
  const strong = dark ? "text-ivory" : "text-ink";
  const link = "font-semibold text-berry underline underline-offset-4";

  if (board.looks.length === 0 && !tryOn.look) {
    return (
      <p className={`text-sm ${muted}`}>
        {t.tip[0]}
        <Link href={localize("/gallery", locale)} className={link}>
          {t.tip[1]}
        </Link>
        {t.tip[2]}
        <Link href={localize("/try-on", locale)} className={link}>
          {t.tip[3]}
        </Link>
        {t.tip[4]}
      </p>
    );
  }

  return (
    <div className="grid gap-3">
      {tryOn.look ? (
        <div className="flex items-center gap-3">
          <span className="flex shrink-0 -space-x-2" aria-hidden="true">
            {[lipHex(tryOn.look.lip), blushHex(tryOn.look.blush)].map((hex, i) =>
              hex ? <span key={i} className="h-8 w-8 rounded-full ring-2 ring-ivory" style={{ backgroundColor: hex }} /> : null,
            )}
          </span>
          <p className={`text-sm ${muted}`}>
            <span className={`font-semibold ${strong}`}>{t.from}</span> {describeLook(tryOn.look, locale)}
          </p>
          <button
            type="button"
            onClick={tryOn.clear}
            className={`ml-auto shrink-0 text-sm underline underline-offset-4 ${muted}`}
            aria-label={`${t.remove}: ${describeLook(tryOn.look, locale)}`}
          >
            {t.remove}
          </button>
        </div>
      ) : null}
      {board.looks.length ? (
        <div>
          <p className={`text-sm font-semibold ${strong}`}>{t.board(board.looks.length)}</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {board.looks.map((l) => (
              <li key={l.id} className="relative h-16 w-12 overflow-hidden rounded-xl ring-1 ring-gold/40" title={l.title[locale]}>
                <Photo name={l.photo} alt={l.title[locale]} sizes="48px" position={l.position ?? "50% 25%"} />
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
