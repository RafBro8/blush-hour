"use client";

import { useEffect, useRef, useState } from "react";
import { clearError, FormField } from "@/components/FormField";
import { SavedLooks } from "@/components/gallery/SavedLooks";
import { contactErrors, focusFirstError, type ContactErrors } from "@/lib/contact";
import { money } from "@/data/prices";
import { plPlural, type Locale } from "@/lib/i18n";
import { useLookBoard } from "@/lib/lookboard";
import { describeLook, useTryOnLook } from "@/lib/tryonLook";
import { clock, whoLine, type Plan, type PlanInput } from "@/lib/planner";
import { site } from "@/lib/site";

type Props = { plan: Plan; input: PlanInput; locale: Locale; onClose: () => void };

const words = {
  en: {
    date: "Wedding date",
    noDate: "Please add your wedding date.",
    noName: "Please add your name.",
    contact: "Please add a phone number or an email address, so we can reply.",
    sent: "Plan sent",
    thanks: (name: string) => `Thank you, ${name}!`,
    body: (date: string, ready: string, who: string, total: string) =>
      `Your morning for ${date} is with ${site.name}: ready by ${ready}, ${who}, estimated from ${total}.`,
    looks: (n: number) => ` Your ${n} saved ${n === 1 ? "look is" : "looks are"} with it too.`,
    tryOn: (d: string) => ` Your try-on colours (${d}) too.`,
    reply: " We reply within one working day, usually much sooner.",
    demo: "Demo site: nothing was sent and nothing was saved.",
    done: "Done",
    title: "Check my date",
    lead: "Your whole plan goes with this message, so there is nothing to explain twice.",
    name: "Your name",
    either: "Phone or email, whichever suits you.",
    phone: "Phone",
    email: "Email",
    notes: "Anything else? (optional)",
    placeholder: "Venue, dress colour, the look you are dreaming of...",
    send: "Send my plan",
    notNow: "Not now",
  },
  pl: {
    date: "Data ślubu",
    noDate: "Podaj datę ślubu.",
    noName: "Podaj swoje imię.",
    contact: "Podaj numer telefonu albo adres e-mail, żebyśmy mogli odpowiedzieć.",
    sent: "Plan wysłany",
    // No name: a Polish greeting needs it in the vocative (Anno, not Anna), which code cannot do reliably.
    thanks: () => "Dziękujemy!",
    body: (date: string, ready: string, who: string, total: string) =>
      `Twój poranek na ${date} jest już u nas: wszystko gotowe na ${ready}, ${who}, szacunkowo od ${total}.`,
    looks: (n: number) => ` Dołączyliśmy też ${n} ${plPlural(n, "zapisany makijaż", "zapisane makijaże", "zapisanych makijaży")}.`,
    tryOn: (d: string) => ` I kolory z przymierzalni: ${d}.`,
    reply: " Odpowiadamy w ciągu jednego dnia roboczego, zwykle dużo szybciej.",
    demo: "Strona demo: nic nie zostało wysłane ani zapisane.",
    done: "Gotowe",
    title: "Sprawdź termin",
    lead: "Cały plan pójdzie razem z tą wiadomością, więc nie trzeba niczego tłumaczyć dwa razy.",
    name: "Imię",
    either: "Telefon albo e-mail, jak Ci wygodniej.",
    phone: "Telefon",
    email: "E-mail",
    notes: "Coś jeszcze? (opcjonalnie)",
    placeholder: "Miejsce, kolor sukni, makijaż Twoich marzeń...",
    send: "Wyślij plan",
    notNow: "Nie teraz",
  },
};

/**
 * "Check my date": the enquiry that carries the whole plan with it.
 * Demo only: nothing is sent and contact details are never saved in the browser.
 */
export function CheckDate({ plan, input, locale, onClose }: Props) {
  const t = words[locale];
  const [sent, setSent] = useState<{ date: string; name: string } | null>(null);
  const [errors, setErrors] = useState<ContactErrors>({});
  const today = new Date().toISOString().slice(0, 10);
  const box = useRef<HTMLElement>(null);
  const board = useLookBoard();
  const tryOn = useTryOnLook();

  // Bring the form (and later the thank-you) into view, and put the cursor in the first field.
  useEffect(() => {
    box.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (!sent) box.current?.querySelector("input")?.focus({ preventScroll: true });
  }, [sent]);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const date = String(f.get("date") ?? "");
    const name = String(f.get("name") ?? "").trim();
    const phone = String(f.get("phone") ?? "").trim();
    const email = String(f.get("email") ?? "").trim();
    const found: ContactErrors = {
      ...(date ? {} : { date: t.noDate }),
      ...(name ? {} : { name: t.noName }),
      ...contactErrors(phone, email, t.contact, locale),
    };
    setErrors(found);
    if (Object.keys(found).length) return focusFirstError(e.currentTarget, found);
    setSent({ date, name: name.split(" ")[0] });
  };

  // "Saturday, June 12, 2027"; in Polish the weekday goes in brackets, so "na" needs no case change: "na 12 czerwca 2027 (sobota)".
  const nice = (d: string) => {
    const date = new Date(`${d}T12:00:00`);
    if (locale === "pl")
      return `${date.toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric" })} (${date.toLocaleDateString("pl-PL", { weekday: "long" })})`;
    return date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  };

  if (sent) {
    return (
      <section ref={box} id="check-date" aria-live="polite" className="rounded-[2rem] bg-berry p-6 text-ivory md:p-8">
        <p className="eyebrow !text-blush">{t.sent}</p>
        <h3 className="display mt-2 text-3xl">{t.thanks(sent.name)}</h3>
        <p className="mt-3 text-ivory/85">
          {t.body(nice(sent.date), clock(plan.readyBy, locale), whoLine(input, locale).toLowerCase(), money(plan.total, locale))}
          {board.looks.length ? t.looks(board.looks.length) : ""}
          {tryOn.look ? t.tryOn(describeLook(tryOn.look, locale)) : ""}
          {t.reply}
        </p>
        <p className="mt-4 rounded-2xl bg-ivory/10 px-4 py-3 text-sm text-ivory/80">{t.demo}</p>
        <button type="button" onClick={onClose} className="btn btn-light mt-5">
          {t.done}
        </button>
      </section>
    );
  }

  return (
    <section ref={box} id="check-date" className="rounded-[2rem] bg-white p-6 ring-2 ring-berry/40 md:p-8 print:hidden">
      <h3 className="display text-2xl text-ink">{t.title}</h3>
      <p className="mt-1 text-sm text-ink-soft">{t.lead}</p>
      <form
        onSubmit={submit}
        onInput={(e) => setErrors((prev) => clearError(prev, (e.target as HTMLInputElement).name))}
        noValidate
        className="mt-5 grid gap-4 sm:grid-cols-2"
      >
        <FormField tone="ivory" label={t.date} name="date" type="date" min={today} required autoComplete="off" error={errors.date} />
        <FormField tone="ivory" label={t.name} name="name" required autoComplete="name" error={errors.name} />
        <p
          id="check-either"
          className={`-mb-2 text-xs sm:col-span-2 ${errors.either ? "text-sm font-medium text-berry" : "text-ink-soft"}`}
        >
          {errors.either ?? t.either}
        </p>
        <FormField
          tone="ivory"
          label={t.phone}
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          error={errors.phone}
          describedBy={errors.either ? "check-either" : undefined}
          aria-invalid={errors.phone || errors.either ? true : undefined}
        />
        <FormField
          tone="ivory"
          label={t.email}
          name="email"
          type="email"
          autoComplete="email"
          error={errors.email}
          describedBy={errors.either ? "check-either" : undefined}
          aria-invalid={errors.email || errors.either ? true : undefined}
        />
        <label className="sm:col-span-2">
          <span className="text-sm font-semibold text-ink">{t.notes}</span>
          <textarea
            name="notes"
            rows={3}
            placeholder={t.placeholder}
            className="mt-2 block w-full rounded-2xl border-0 bg-ivory px-4 py-3 text-ink ring-1 ring-gold/40 placeholder:text-ink-soft/60 focus:ring-2 focus:ring-berry"
          />
        </label>
        <div className="sm:col-span-2">
          <SavedLooks locale={locale} />
        </div>
        <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
          <button type="submit" className="btn btn-primary">
            {t.send}
          </button>
          <button type="button" onClick={onClose} className="btn btn-ghost">
            {t.notNow}
          </button>
        </div>
      </form>
    </section>
  );
}
