"use client";

import type { Locale } from "@/lib/i18n";

type Props = { saved: boolean; onToggle: () => void; title: string; locale: Locale; variant?: "overlay" | "pill" };

const words = {
  en: {
    remove: (t: string) => `Remove ${t} from your Look board`,
    save: (t: string) => `Save ${t} to your Look board`,
    on: "On your Look board",
    add: "Save to my Look board",
  },
  pl: {
    remove: (t: string) => `Usuń z tablicy inspiracji: ${t}`,
    save: (t: string) => `Zapisz na tablicy inspiracji: ${t}`,
    on: "Na Twojej tablicy",
    add: "Zapisz na mojej tablicy",
  },
};

export function HeartIcon({ filled, className = "h-5 w-5" }: { filled: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`heart ${filled ? "is-saved" : ""} ${className}`} aria-hidden="true">
      <path
        d="M12 20.5s-7.5-4.6-9.4-9.3C1.3 7.9 3.4 4.5 6.9 4.5c2.1 0 3.6 1.2 5.1 3 1.5-1.8 3-3 5.1-3 3.5 0 5.6 3.4 4.3 6.7-1.9 4.7-9.4 9.3-9.4 9.3z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Save a look to the Look board, or take it off again. */
export function HeartButton({ saved, onToggle, title, locale, variant = "overlay" }: Props) {
  const t = words[locale];
  const label = saved ? t.remove(title) : t.save(title);
  if (variant === "pill") {
    return (
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={saved}
        aria-label={label}
        className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors ${
          saved ? "bg-blush text-berry-deep" : "bg-ivory/10 text-ivory ring-1 ring-ivory/40 hover:bg-ivory/20"
        }`}
      >
        <HeartIcon filled={saved} />
        {saved ? t.on : t.add}
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={saved}
      aria-label={label}
      className={`absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full shadow-md backdrop-blur-md transition-colors ${
        saved ? "bg-berry text-ivory" : "bg-ivory/85 text-berry hover:bg-ivory"
      }`}
    >
      <HeartIcon filled={saved} />
    </button>
  );
}
