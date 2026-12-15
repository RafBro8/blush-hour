"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { clearError, FormField } from "@/components/FormField";
import { SavedLooks } from "@/components/gallery/SavedLooks";
import { money } from "@/data/prices";
import type { Locale } from "@/lib/i18n";
import { useLookBoard } from "@/lib/lookboard";
import { describeLook, useTryOnLook } from "@/lib/tryonLook";
import { bookable, dayKey, isSaturday, nextDays, slots, type Day } from "@/lib/booking";
import { contactErrors, focusFirstError, type ContactErrors } from "@/lib/contact";
import { clock } from "@/lib/planner";
import { site } from "@/lib/site";

// Today's date only exists in the browser; the server renders the page without the days.
const noop = () => () => {};
const useToday = () =>
  useSyncExternalStore(
    noop,
    () => dayKey(new Date()),
    () => null,
  );

const groups = [...new Set(bookable.map((b) => b.group.en))];
const tag = { en: "en-US", pl: "pl-PL" } as const;

const words = {
  en: {
    name: "Please add your name.",
    contact: "Please add a phone number or an email address, so we can confirm.",
    booked: "Booked in",
    seeYou: (name: string) => `See you soon, ${name}!`,
    summary: (service: string, date: string, time: string, price: string) => `${service}, ${date} at ${time}, from ${price}`,
    looks: (n: number) => ` Your ${n} saved ${n === 1 ? "look goes" : "looks go"} to your artist.`,
    tryOn: (d: string) => ` Your try-on colours (${d}) go too.`,
    reminder: " We will send a reminder the day before.",
    demo: "Demo site: nothing was booked, sent or saved.",
    again: "Book something else",
    step1: "What would you like?",
    step2: "Pick a day",
    step3: "Pick a time",
    step4: "Your details",
    loading: "Loading the calendar...",
    closed: "Closed",
    closedShort: "Closed",
    full: "Full",
    length: (date: string, minutes: number) => `${date}, ${minutes} minutes.`,
    saturday: " Saturday mornings are kept for weddings, so studio visits start at noon.",
    taken: "Taken: ",
    first: "Choose a service and a day first.",
    yourName: "Your name",
    either: "Phone or email, whichever suits you.",
    phone: "Phone",
    email: "Email",
    notes: "Anything we should know? (optional)",
    placeholder: "The occasion, your outfit, sensitive skin...",
    confirm: "Confirm my booking",
    change: "Free to change up to 24 hours before. Prefer to talk? Call or text",
  },
  pl: {
    name: "Podaj swoje imię.",
    contact: "Podaj numer telefonu albo adres e-mail, żebyśmy mogli potwierdzić wizytę.",
    booked: "Zarezerwowane",
    // No name: a Polish greeting needs it in the vocative (Anno, not Anna), which code cannot do reliably.
    seeYou: () => "Do zobaczenia!",
    summary: (service: string, date: string, time: string, price: string) => `${service}, ${date}, godz. ${time}, od ${price}`,
    looks: (n: number) => (n === 1 ? " Zapisany makijaż przekażemy zespołowi." : ` Zapisane makijaże (${n}) przekażemy zespołowi.`),
    tryOn: (d: string) => ` Kolory z przymierzalni też: ${d}.`,
    reminder: " Dzień wcześniej wyślemy przypomnienie.",
    demo: "Strona demo: nic nie zostało zarezerwowane, wysłane ani zapisane.",
    again: "Zarezerwuj coś jeszcze",
    step1: "Na co masz ochotę?",
    step2: "Wybierz dzień",
    step3: "Wybierz godzinę",
    step4: "Twoje dane",
    loading: "Ładowanie kalendarza...",
    closed: "Nieczynne",
    // A phone-width day cell fits about 40 px: "Nieczynne" shows from sm up, a cross below it.
    closedShort: "\u00d7",
    full: "Pełny",
    length: (date: string, minutes: number) => `${date}, ${minutes} min.`,
    saturday: " Soboty do południa rezerwujemy dla ślubów, więc wizyty w studiu zaczynają się od 12:00.",
    taken: "Zajęte: ",
    first: "Najpierw wybierz usługę i dzień.",
    yourName: "Imię",
    either: "Telefon albo e-mail, jak Ci wygodniej.",
    phone: "Telefon",
    email: "E-mail",
    notes: "Coś, o czym powinniśmy wiedzieć? (opcjonalnie)",
    placeholder: "Okazja, strój, wrażliwa skóra...",
    confirm: "Potwierdź rezerwację",
    change: "Zmiana bezpłatna do 24 godzin przed wizytą. Wolisz porozmawiać? Zadzwoń albo napisz SMS:",
  },
};

/**
 * Studio booking demo: service, day, time, details. A real studio's own booking
 * tool takes this place; this shows the visitor how quick it will feel.
 */
export function StudioBooking({ locale }: { locale: Locale }) {
  const t = words[locale];
  const longDate = (d: Date) => d.toLocaleDateString(tag[locale], { weekday: "long", month: "long", day: "numeric" });
  const today = useToday();
  const board = useLookBoard();
  const tryOn = useTryOnLook();
  const days = today ? nextDays(today) : [];
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [day, setDay] = useState<Day | null>(null);
  const [time, setTime] = useState<number | null>(null);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [done, setDone] = useState<{ name: string } | null>(null);
  const service = bookable.find((b) => b.id === serviceId) ?? null;
  const times = day && service ? slots(day, service.minutes) : [];
  const step2 = useRef<HTMLFieldSetElement>(null);
  const step3 = useRef<HTMLFieldSetElement>(null);
  const step4 = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLDivElement>(null);

  const reveal = (el: HTMLElement | null) => requestAnimationFrame(() => el?.scrollIntoView({ behavior: "smooth", block: "nearest" }));

  const pickService = (id: string) => {
    setServiceId(id);
    const length = bookable.find((b) => b.id === id)!.minutes;
    // A longer service may no longer fit the chosen time.
    if (day && time !== null && !slots(day, length).some((s) => s.start === time && s.free)) setTime(null);
    if (!day) reveal(step2.current);
  };

  useEffect(() => {
    if (done) top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [done]);

  // The choices live in the address (?service=&day=&time=), so they survive the
  // EN | PL switch and a reload, and a link can be sent with them made. Only the
  // choices: a name, phone or email never goes into an address.
  const restored = useRef(false);
  useEffect(() => {
    if (!today || restored.current) return;
    restored.current = true;
    const q = new URLSearchParams(window.location.search);
    const s = bookable.find((b) => b.id === q.get("service"));
    const d = nextDays(today).find((x) => x.key === q.get("day") && x.open && !x.full);
    const start = Number(q.get("time"));
    const fits = s && d && slots(d, s.minutes).some((x) => x.start === start && x.free);
    /* eslint-disable react-hooks/set-state-in-effect -- reading the address once, after today is known */
    if (s) setServiceId(s.id);
    if (d) setDay(d);
    if (fits) setTime(start);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [today]);

  useEffect(() => {
    if (!restored.current) return;
    const q = new URLSearchParams();
    if (serviceId) q.set("service", serviceId);
    if (day) q.set("day", day.key);
    if (time !== null) q.set("time", String(time));
    const search = q.size ? `?${q}` : "";
    if (window.location.search !== search)
      window.history.replaceState(null, "", `${window.location.pathname}${search}${window.location.hash}`);
  }, [serviceId, day, time]);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const phone = String(f.get("phone") ?? "").trim();
    const email = String(f.get("email") ?? "").trim();
    const found: ContactErrors = { ...(name ? {} : { name: t.name }), ...contactErrors(phone, email, t.contact, locale) };
    setErrors(found);
    if (Object.keys(found).length) return focusFirstError(e.currentTarget, found);
    setDone({ name: name.split(" ")[0] });
  };

  if (done && service && day && time !== null) {
    return (
      <div ref={top} aria-live="polite" className="scroll-mt-28 rounded-[2rem] bg-berry p-6 text-ivory md:p-10">
        <p className="eyebrow !text-blush">{t.booked}</p>
        <h3 className="display mt-2 text-3xl md:text-4xl">{t.seeYou(done.name)}</h3>
        <p className="mt-3 max-w-xl text-lg text-ivory/85">
          {t.summary(service.name[locale], longDate(day.date), clock(time, locale), money(service.price, locale))}.
          {board.looks.length ? t.looks(board.looks.length) : ""}
          {tryOn.look ? t.tryOn(describeLook(tryOn.look, locale)) : ""}
          {t.reminder}
        </p>
        <p className="mt-5 rounded-2xl bg-ivory/10 px-4 py-3 text-sm text-ivory/80">{t.demo}</p>
        <button
          type="button"
          onClick={() => {
            setDone(null);
            setServiceId(null);
            setDay(null);
            setTime(null);
          }}
          className="btn btn-light mt-6"
        >
          {t.again}
        </button>
      </div>
    );
  }

  const stepTitle = (n: number, text: string, active: boolean) => (
    <legend className="flex items-center gap-3">
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${active ? "bg-berry text-ivory" : "bg-cream text-ink-soft"}`}
      >
        {n}
      </span>
      <span className="display text-2xl text-ink">{text}</span>
    </legend>
  );

  return (
    <div ref={top} className="grid scroll-mt-28 gap-10">
      <fieldset>
        {stepTitle(1, t.step1, true)}
        <div className="mt-5 space-y-6">
          {groups.map((g) => (
            <div key={g}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
                {bookable.find((b) => b.group.en === g)!.group[locale]}
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {bookable
                  .filter((b) => b.group.en === g)
                  .map((b) => (
                    <label
                      key={b.id}
                      className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl px-4 py-3 ring-1 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-berry ${
                        serviceId === b.id ? "bg-berry text-ivory ring-berry" : "bg-white text-ink ring-gold/35 hover:ring-berry"
                      }`}
                    >
                      <input
                        type="radio"
                        name="service"
                        value={b.id}
                        checked={serviceId === b.id}
                        onChange={() => pickService(b.id)}
                        className="sr-only"
                      />
                      <span>
                        <span className="block font-semibold">{b.name[locale]}</span>
                        <span className={`text-xs ${serviceId === b.id ? "text-blush" : "text-ink-soft"}`}>{b.minutes} min</span>
                      </span>
                      <span className="shrink-0 whitespace-nowrap font-display text-lg">{money(b.price, locale)}</span>
                    </label>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </fieldset>

      <fieldset ref={step2} disabled={!service} className={`scroll-mt-28 transition-opacity ${service ? "" : "opacity-45"}`}>
        {stepTitle(2, t.step2, !!service)}
        <div className="mt-5">
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {today === null ? <p className="col-span-7 text-sm text-ink-soft">{t.loading}</p> : null}
            {days.map((d) => {
              const can = d.open && !d.full;
              const chosen = day?.key === d.key;
              return (
                <label
                  key={d.key}
                  className={`flex flex-col items-center rounded-xl py-2.5 text-center sm:rounded-2xl sm:py-3 ring-1 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-berry ${
                    chosen
                      ? "bg-berry text-ivory ring-berry"
                      : can
                        ? "cursor-pointer bg-white text-ink ring-gold/35 hover:ring-berry"
                        : "bg-cream/60 text-ink-soft/60 ring-transparent"
                  }`}
                >
                  <input
                    type="radio"
                    name="day"
                    value={d.key}
                    disabled={!can}
                    checked={chosen}
                    onChange={() => {
                      setDay(d);
                      setTime(null);
                      reveal(step3.current);
                    }}
                    className="sr-only"
                  />
                  <span className="text-[0.65rem] font-semibold uppercase sm:text-xs">
                    {d.date.toLocaleDateString(tag[locale], { weekday: "short" }).replace(".", "")}
                  </span>
                  <span className="display text-xl sm:text-2xl">{d.date.getDate()}</span>
                  <span className="text-[0.6rem] sm:text-[0.7rem]">
                    {!d.open ? (
                      <>
                        <span aria-hidden="true" className="sm:hidden">
                          {t.closedShort}
                        </span>
                        <span className="sr-only sm:not-sr-only">{t.closed}</span>
                      </>
                    ) : d.full ? (
                      t.full
                    ) : (
                      d.date.toLocaleDateString(tag[locale], { month: "short" }).replace(".", "")
                    )}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      </fieldset>

      <fieldset ref={step3} disabled={!day || !service} className={`scroll-mt-28 transition-opacity ${day && service ? "" : "opacity-45"}`}>
        {stepTitle(3, t.step3, !!(day && service))}
        {day && service ? (
          <>
            <p className="mt-3 text-sm text-ink-soft">
              {t.length(longDate(day.date), service.minutes)}
              {isSaturday(day) ? t.saturday : ""}
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
              {times.map((slot) => (
                <label
                  key={slot.start}
                  className={`flex min-h-11 items-center justify-center rounded-full text-sm font-semibold ring-1 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-berry ${
                    time === slot.start
                      ? "bg-berry text-ivory ring-berry"
                      : slot.free
                        ? "cursor-pointer bg-white text-ink ring-gold/35 hover:ring-berry"
                        : "bg-cream/60 text-ink-soft/50 line-through ring-transparent"
                  }`}
                >
                  <input
                    type="radio"
                    name="time"
                    value={slot.start}
                    disabled={!slot.free}
                    checked={time === slot.start}
                    onChange={() => {
                      setTime(slot.start);
                      reveal(step4.current);
                    }}
                    className="sr-only"
                  />
                  <span className="sr-only">{slot.free ? "" : t.taken}</span>
                  {clock(slot.start, locale)}
                </label>
              ))}
            </div>
          </>
        ) : (
          <p className="mt-3 text-sm text-ink-soft">{t.first}</p>
        )}
      </fieldset>

      <div ref={step4} className={`scroll-mt-28 transition-opacity ${time !== null ? "" : "pointer-events-none opacity-45"}`}>
        <form onSubmit={submit} onInput={(e) => setErrors((prev) => clearError(prev, (e.target as HTMLInputElement).name))} noValidate>
          <fieldset disabled={time === null}>
            {stepTitle(4, t.step4, time !== null)}
            {service && day && time !== null ? (
              <p className="mt-4 rounded-2xl bg-blush-soft px-4 py-3 text-sm text-ink">
                <strong>{service.name[locale]}</strong>
                {t.summary("", longDate(day.date), clock(time, locale), money(service.price, locale))}
              </p>
            ) : null}
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <FormField label={t.yourName} name="name" autoComplete="name" className="sm:col-span-2" error={errors.name} />
              <p
                id="booking-either"
                className={`-mb-2 text-xs sm:col-span-2 ${errors.either ? "text-sm font-medium text-berry" : "text-ink-soft"}`}
              >
                {errors.either ?? t.either}
              </p>
              <FormField
                label={t.phone}
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                error={errors.phone}
                describedBy={errors.either ? "booking-either" : undefined}
                aria-invalid={errors.phone || errors.either ? true : undefined}
              />
              <FormField
                label={t.email}
                name="email"
                type="email"
                autoComplete="email"
                error={errors.email}
                describedBy={errors.either ? "booking-either" : undefined}
                aria-invalid={errors.email || errors.either ? true : undefined}
              />
              <label className="sm:col-span-2">
                <span className="text-sm font-semibold text-ink">{t.notes}</span>
                <textarea
                  name="notes"
                  rows={3}
                  placeholder={t.placeholder}
                  className="mt-2 block w-full rounded-2xl border-0 bg-white px-4 py-3 text-ink ring-1 ring-gold/40 placeholder:text-ink-soft/60 focus:ring-2 focus:ring-berry"
                />
              </label>
              <div className="sm:col-span-2">
                <SavedLooks locale={locale} />
              </div>
              <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
                <button type="submit" className="btn btn-primary">
                  {t.confirm}
                </button>
                <p className="text-xs text-ink-soft">
                  {t.change} <span className="whitespace-nowrap">{site.phone}</span>.
                </p>
              </div>
            </div>
          </fieldset>
        </form>
      </div>
    </div>
  );
}
