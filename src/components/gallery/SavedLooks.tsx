"use client";

import Link from "next/link";
import { Photo } from "@/components/Photo";
import { useLookBoard } from "@/lib/lookboard";

/** The Look board inside a form: the saved looks travel with the message. */
export function SavedLooks({ tone = "light" }: { tone?: "light" | "dark" }) {
  const board = useLookBoard();
  const muted = tone === "dark" ? "text-ivory/75" : "text-ink-soft";
  if (board.looks.length === 0) {
    return (
      <p className={`text-sm ${muted}`}>
        Tip: heart the looks you love in the{" "}
        <Link href="/gallery" className="font-semibold text-berry underline underline-offset-4">
          gallery
        </Link>{" "}
        and they come with your message.
      </p>
    );
  }
  return (
    <div>
      <p className={`text-sm font-semibold ${tone === "dark" ? "text-ivory" : "text-ink"}`}>
        Your Look board comes too ({board.looks.length})
      </p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {board.looks.map((l) => (
          <li key={l.id} className="relative h-16 w-12 overflow-hidden rounded-xl ring-1 ring-gold/40" title={l.title}>
            <Photo name={l.photo} alt={l.title} sizes="48px" position={l.position ?? "50% 25%"} />
          </li>
        ))}
      </ul>
    </div>
  );
}
