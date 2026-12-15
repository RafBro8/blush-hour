"use client";

import { useState } from "react";
import { giftAmounts } from "@/data/services";
import { money } from "@/data/prices";
import { ClockFace } from "@/components/ClockFace";
import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

const words = {
  en: {
    eyebrow: "Gift cards",
    title: ["Give someone", "their hour."],
    lead: "For birthdays, Mother\u2019s Day, or the bride-to-be. Sent by email, spent on anything on the menu.",
    amount: "Gift card amount",
    buy: (a: string) => `Buy a ${a} gift card`,
    note: "Demo site: on a real studio's site this opens their own gift card checkout.",
  },
  pl: {
    eyebrow: "Bony podarunkowe",
    title: ["Podaruj komuś", site.name + "."],
    lead: "Na urodziny, Dzień Matki albo dla przyszłej panny młodej. Wysyłany e-mailem, do wykorzystania na wszystko z naszej oferty.",
    amount: "Kwota bonu",
    buy: (a: string) => `Kup bon na ${a}`,
    note: "Strona demo: na stronie prawdziwego studia ten przycisk otwiera jego własny sklep z bonami.",
  },
};

/** Gift cards. On a real site the button opens the studio's own gift card shop (Square, GlossGenius and others sell them). */
export function GiftCards({ locale }: { locale: Locale }) {
  const t = words[locale];
  const [amount, setAmount] = useState(giftAmounts[1]);
  const [note, setNote] = useState(false);
  return (
    <div className="relative overflow-clip rounded-[2.5rem] bg-berry p-8 text-ivory md:p-12">
      <ClockFace className="absolute -right-20 -top-20 h-56 w-52 opacity-20" />
      <p className="eyebrow !text-blush">{t.eyebrow}</p>
      <h2 className="display mt-3 text-4xl md:text-5xl">
        {t.title[0]} <em className="font-normal text-blush">{t.title[1]}</em>
      </h2>
      <p className="mt-3 max-w-md text-ivory/80">{t.lead}</p>
      <div role="radiogroup" aria-label={t.amount} className="mt-6 flex flex-wrap gap-2">
        {giftAmounts.map((a) => (
          <button
            key={a}
            role="radio"
            aria-checked={amount === a}
            onClick={() => {
              setAmount(a);
              setNote(false);
            }}
            className={`min-h-11 rounded-full px-5 text-sm font-semibold transition-colors ${
              amount === a ? "bg-ivory text-berry-deep" : "text-ivory ring-1 ring-ivory/50 hover:bg-ivory/10"
            }`}
          >
            {money(a, locale)}
          </button>
        ))}
      </div>
      <button type="button" className="btn btn-light mt-6" onClick={() => setNote(true)}>
        {t.buy(money(amount, locale))}
      </button>
      <p aria-live="polite" className="mt-3 min-h-5 text-sm text-blush">
        {note ? t.note : ""}
      </p>
    </div>
  );
}
