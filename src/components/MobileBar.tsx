import Link from "next/link";
import { localize, type Locale } from "@/lib/i18n";
import { bookHref, site } from "@/lib/site";
import { CalendarIcon, ChatIcon, PhoneIcon } from "./Icons";

const words = {
  en: { label: "Quick contact", call: "Call", text: "Text", book: "Book now" },
  pl: { label: "Szybki kontakt", call: "Zadzwoń", text: "SMS", book: "Zarezerwuj" },
};

/** Book, call and text, always one thumb away on a phone. Hidden on larger screens, where the header has them. */
export function MobileBar({ locale }: { locale: Locale }) {
  const t = words[locale];
  return (
    <nav
      aria-label={t.label}
      className="fixed inset-x-0 bottom-0 z-50 print:hidden border-t border-gold/30 bg-ivory/95 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-[1fr_1fr_1.6fr] gap-2">
        <a
          href={site.phoneHref}
          className="flex flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 text-[0.72rem] font-semibold text-ink active:bg-blush-soft"
        >
          <PhoneIcon />
          {t.call}
        </a>
        <a
          href={site.smsHref}
          className="flex flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 text-[0.72rem] font-semibold text-ink active:bg-blush-soft"
        >
          <ChatIcon />
          {t.text}
        </a>
        <Link href={localize(bookHref, locale)} className="btn btn-primary !min-h-12 !px-4">
          <CalendarIcon />
          {t.book}
        </Link>
      </div>
    </nav>
  );
}
