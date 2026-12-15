"use client";

import { useEffect, useRef, useState } from "react";
import { menu } from "@/data/services";
import { money } from "@/data/prices";
import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

const words = {
  en: { tabs: "Services", popular: "Most booked", from: "from" },
  pl: { tabs: "Usługi", popular: "Najczęściej wybierane", from: "od" },
};

/** The price list, in tabs. #bridal, #events, #studio or #lessons in the address opens that tab. */
export function ServiceMenu({ locale }: { locale: Locale }) {
  const t = words[locale];
  const [active, setActive] = useState(menu[0].id);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      if (menu.some((t) => t.id === id)) setActive(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const select = (i: number) => {
    const t = menu[(i + menu.length) % menu.length];
    setActive(t.id);
    tabs.current[(i + menu.length) % menu.length]?.focus();
    history.replaceState(null, "", `#${t.id}`);
  };

  const tab = menu.find((t) => t.id === active)!;
  const items = tab.items.filter((i) => site.offersHair || !i.hair);

  return (
    <div>
      <div role="tablist" aria-label={t.tabs} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none]">
        {menu.map((m, i) => (
          <button
            key={m.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`tab-${m.id}`}
            aria-selected={m.id === active}
            aria-controls={`panel-${m.id}`}
            tabIndex={m.id === active ? 0 : -1}
            onClick={() => select(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") select(i + 1);
              if (e.key === "ArrowLeft") select(i - 1);
            }}
            className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
              m.id === active
                ? "bg-berry text-white shadow-[0_10px_24px_-12px_rgb(142_47_86/0.8)]"
                : "bg-white text-ink ring-1 ring-gold/30 hover:bg-blush-soft"
            }`}
          >
            {m.label[locale]}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${tab.id}`} aria-labelledby={`tab-${tab.id}`} className="mt-6">
        <p className="max-w-2xl text-ink-soft">{tab.intro[locale]}</p>
        <ul className="mt-6 divide-y divide-gold/25 rounded-[2rem] bg-white px-6 ring-1 ring-gold/20 md:px-8">
          {items.map((item) => (
            <li key={item.name.en} className="flex items-start justify-between gap-6 py-5">
              <div>
                <h3 className="flex flex-wrap items-center gap-2 font-semibold text-ink">
                  {item.name[locale]}
                  {item.popular ? (
                    <span className="rounded-full bg-blush-soft px-2 py-0.5 text-[0.7rem] font-semibold text-berry-deep">{t.popular}</span>
                  ) : null}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.detail[locale]}</p>
                {item.minutes ? <p className="mt-1 text-xs text-ink-soft">{item.minutes} min</p> : null}
              </div>
              <p className="display shrink-0 text-right text-xl text-ink">
                {typeof item.price === "number" ? (
                  <>
                    <span className="block text-[0.65rem] font-sans font-semibold uppercase tracking-wider text-ink-soft">{t.from}</span>
                    {money(item.price, locale)}
                  </>
                ) : (
                  `+ ${money(item.price.add, locale)}`
                )}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
