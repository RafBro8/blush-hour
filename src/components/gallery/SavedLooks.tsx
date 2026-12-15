"use client";

import Link from "next/link";
import { Photo } from "@/components/Photo";
import { useLookBoard } from "@/lib/lookboard";
import { blushHex, describeLook, lipHex, useTryOnLook } from "@/lib/tryonLook";

/** The Look board and the try-on colours inside a form: both travel with the message. */
export function SavedLooks({ tone = "light" }: { tone?: "light" | "dark" }) {
  const board = useLookBoard();
  const tryOn = useTryOnLook();
  const dark = tone === "dark";
  const muted = dark ? "text-ivory/75" : "text-ink-soft";
  const strong = dark ? "text-ivory" : "text-ink";
  const link = "font-semibold text-berry underline underline-offset-4";

  if (board.looks.length === 0 && !tryOn.look) {
    return (
      <p className={`text-sm ${muted}`}>
        Tip: heart the looks you love in the{" "}
        <Link href="/gallery" className={link}>
          gallery
        </Link>
        , or{" "}
        <Link href="/try-on" className={link}>
          try a colour on
        </Link>
        , and they come with your message.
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
            <span className={`font-semibold ${strong}`}>From the try-on:</span> {describeLook(tryOn.look)}
          </p>
          <button
            type="button"
            onClick={tryOn.clear}
            className={`ml-auto shrink-0 text-sm underline underline-offset-4 ${muted}`}
            aria-label={`Remove ${describeLook(tryOn.look)}`}
          >
            Remove
          </button>
        </div>
      ) : null}
      {board.looks.length ? (
        <div>
          <p className={`text-sm font-semibold ${strong}`}>Your Look board comes too ({board.looks.length})</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {board.looks.map((l) => (
              <li key={l.id} className="relative h-16 w-12 overflow-hidden rounded-xl ring-1 ring-gold/40" title={l.title}>
                <Photo name={l.photo} alt={l.title} sizes="48px" position={l.position ?? "50% 25%"} />
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
