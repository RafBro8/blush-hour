"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import photos from "@/data/photos.json";
import { categories, type Look } from "@/data/gallery";
import type { Locale } from "@/lib/i18n";
import { useLookBoard } from "@/lib/lookboard";
import { HeartButton } from "./HeartButton";

type Props = { items: Look[]; index: number; onIndex: (i: number) => void; onClose: () => void; locale: Locale };

const words = {
  en: { of: (t: string, i: number, n: number) => `${t}, ${i} of ${n}`, close: "Close", prev: "Previous look", next: "Next look" },
  pl: {
    of: (t: string, i: number, n: number) => `${t}, ${i} z ${n}`,
    close: "Zamknij",
    prev: "Poprzedni makijaż",
    next: "Następny makijaż",
  },
};

/**
 * Full-screen viewer. Arrow keys or a swipe to move, Escape to close.
 * Focus stays inside while it is open and goes back to the photo that opened it.
 */
export function Viewer({ items, index, onIndex, onClose, locale }: Props) {
  const t = words[locale];
  const look = items[index];
  const title = look.title[locale];
  const photo = photos[look.photo];
  const dialog = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const board = useLookBoard();
  const count = items.length;
  const go = (step: number) => onIndex((index + step + count) % count);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
      opener?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onIndex((index + 1) % count);
      else if (e.key === "ArrowLeft") onIndex((index - 1 + count) % count);
      else if (e.key === "Tab" && dialog.current) {
        const focusable = dialog.current.querySelectorAll<HTMLElement>("button");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, count, onIndex, onClose]);

  return (
    <div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label={t.of(title, index + 1, count)}
      className="viewer fixed inset-0 z-[70] flex flex-col bg-ink/95 text-ivory backdrop-blur-sm"
    >
      <div className="flex items-center justify-between px-5 py-3 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-ivory/60">
          {index + 1} / {count}
        </p>
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="flex h-11 w-11 items-center justify-center rounded-full text-3xl leading-none text-ivory/80 hover:bg-ivory/10 hover:text-ivory"
        >
          &times;
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-20"
        onClick={(e) => e.target === e.currentTarget && onClose()}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        <Image
          key={look.id}
          src={photo.src}
          width={photo.width}
          height={photo.height}
          alt={look.alt[locale]}
          placeholder="blur"
          blurDataURL={photo.blur}
          sizes="(min-width: 640px) 80vw, 100vw"
          className="h-auto max-h-full w-auto max-w-full rounded-2xl object-contain"
        />
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label={t.prev}
          className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/10 text-xl text-ivory hover:bg-ivory/20 sm:left-6"
        >
          &larr;
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label={t.next}
          className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/10 text-xl text-ivory hover:bg-ivory/20 sm:right-6"
        >
          &rarr;
        </button>
      </div>

      <div className="mx-auto flex w-full max-w-4xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blush">
            {categories.find((c) => c.id === look.category)?.label[locale]}
          </p>
          <p className="display mt-1 text-2xl sm:text-3xl">{title}</p>
        </div>
        <HeartButton variant="pill" saved={board.has(look.id)} onToggle={() => board.toggle(look.id)} title={title} locale={locale} />
      </div>
    </div>
  );
}
