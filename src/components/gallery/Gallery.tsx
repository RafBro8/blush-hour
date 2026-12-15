"use client";

import { useState } from "react";
import { Photo } from "@/components/Photo";
import { categories, gallery, type LookCategory } from "@/data/gallery";
import { useLookBoard } from "@/lib/lookboard";
import { site } from "@/lib/site";
import { HeartButton } from "./HeartButton";
import { LookBoard } from "./LookBoard";
import { Viewer } from "./Viewer";

const offered = gallery.filter((l) => site.offersHair || l.category !== "hair");
const filters = categories.filter((c) => site.offersHair || !c.hair);

/** Filterable gallery: tap a photo to see it full screen, tap a heart to save it to the Look board. */
export function Gallery() {
  const [filter, setFilter] = useState<LookCategory | "all">("all");
  const [open, setOpen] = useState<number | null>(null);
  const board = useLookBoard();
  const items = filter === "all" ? offered : offered.filter((l) => l.category === filter);

  const chip = (id: LookCategory | "all", label: string, count: number) => (
    <button
      key={id}
      type="button"
      aria-pressed={filter === id}
      onClick={() => setFilter(id)}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors ${
        filter === id
          ? "bg-berry text-ivory shadow-[0_10px_24px_-12px_rgb(142_47_86/0.8)]"
          : "bg-white text-ink ring-1 ring-gold/40 hover:ring-berry"
      }`}
    >
      {label}
      <span className={`text-xs ${filter === id ? "text-blush" : "text-ink-soft"}`}>{count}</span>
    </button>
  );

  return (
    <>
      <div role="group" aria-label="Show looks" className="flex flex-wrap gap-2">
        {chip("all", "All looks", offered.length)}
        {filters.map((c) => chip(c.id, c.label, offered.filter((l) => l.category === c.id).length))}
      </div>
      <p aria-live="polite" className="sr-only">
        Showing {items.length} looks
      </p>

      <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-5 lg:grid-cols-3 lg:pb-12 lg:[&>li:nth-child(3n+2)]:translate-y-12">
        {items.map((look, i) => {
          return (
            <li key={look.id}>
              <figure className="group relative">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-cream">
                  <Photo
                    name={look.photo}
                    alt={look.alt}
                    sizes="(min-width: 1024px) 380px, 50vw"
                    position={look.position ?? "50% 30%"}
                    className="transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    aria-label={`View ${look.title} full screen`}
                    className="absolute inset-0 z-[1] cursor-zoom-in"
                  />
                  <HeartButton saved={board.has(look.id)} onToggle={() => board.toggle(look.id)} title={look.title} />
                </div>
                <figcaption className="mt-2 px-1 text-sm font-semibold text-ink">{look.title}</figcaption>
              </figure>
            </li>
          );
        })}
      </ul>

      {open !== null && items[open] ? <Viewer items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} /> : null}
      <LookBoard />
    </>
  );
}
