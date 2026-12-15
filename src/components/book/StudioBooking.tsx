"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { SavedLooks } from "@/components/gallery/SavedLooks";
import { money } from "@/data/prices";
import { useLookBoard } from "@/lib/lookboard";
import { describeLook, useTryOnLook } from "@/lib/tryonLook";
import { bookable, dayKey, isSaturday, nextDays, slots, type Day } from "@/lib/booking";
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
const longDate = (d: Date) => d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

/**
 * Studio booking demo: service, day, time, details. A real studio's own booking
 * tool takes this place; this shows the visitor how quick it will feel.
 */
export function StudioBooking() {
  const today = useToday();
  const board = useLookBoard();
  const tryOn = useTryOnLook();
  const days = today ? nextDays(today) : [];
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [day, setDay] = useState<Day | null>(null);
  const [time, setTime] = useState<number | null>(null);
  const [error, setError] = useState("");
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

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const phone = String(f.get("phone") ?? "").trim();
    const email = String(f.get("email") ?? "").trim();
    if (!name) return setError("Please add your name.");
    if (!phone && !email) return setError("Please add a phone number or an email address, so we can confirm.");
    setError("");
    setDone({ name: name.split(" ")[0] });
  };

  if (done && service && day && time !== null) {
    return (
      <div ref={top} aria-live="polite" className="scroll-mt-28 rounded-[2rem] bg-berry p-6 text-ivory md:p-10">
        <p className="eyebrow !text-blush">Booked in</p>
        <h3 className="display mt-2 text-3xl md:text-4xl">See you soon, {done.name}!</h3>
        <p className="mt-3 max-w-xl text-lg text-ivory/85">
          {service.name.en}, {longDate(day.date)} at {clock(time)}, from {money(service.price)}.
          {board.looks.length
            ? ` Your ${board.looks.length} saved ${board.looks.length === 1 ? "look goes" : "looks go"} to your artist.`
            : ""}
          {tryOn.look ? ` Your try-on colours (${describeLook(tryOn.look)}) go too.` : ""} We will send a reminder the day before.
        </p>
        <p className="mt-5 rounded-2xl bg-ivory/10 px-4 py-3 text-sm text-ivory/80">Demo site: nothing was booked, sent or saved.</p>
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
          Book something else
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
        {stepTitle(1, "What would you like?", true)}
        <div className="mt-5 space-y-6">
          {groups.map((g) => (
            <div key={g}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">{g}</p>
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
                        <span className="block font-semibold">{b.name.en}</span>
                        <span className={`text-xs ${serviceId === b.id ? "text-blush" : "text-ink-soft"}`}>{b.minutes} min</span>
                      </span>
                      <span className="shrink-0 font-display text-lg">{money(b.price)}</span>
                    </label>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </fieldset>

      <fieldset ref={step2} disabled={!service} className={`scroll-mt-28 transition-opacity ${service ? "" : "opacity-45"}`}>
        {stepTitle(2, "Pick a day", !!service)}
        <div className="mt-5">
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {today === null ? <p className="col-span-7 text-sm text-ink-soft">Loading the calendar...</p> : null}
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
                    {d.date.toLocaleDateString("en-US", { weekday: "short" })}
                  </span>
                  <span className="display text-xl sm:text-2xl">{d.date.getDate()}</span>
                  <span className="text-[0.6rem] sm:text-[0.7rem]">
                    {!d.open ? "Closed" : d.full ? "Full" : d.date.toLocaleDateString("en-US", { month: "short" })}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      </fieldset>

      <fieldset ref={step3} disabled={!day || !service} className={`scroll-mt-28 transition-opacity ${day && service ? "" : "opacity-45"}`}>
        {stepTitle(3, "Pick a time", !!(day && service))}
        {day && service ? (
          <>
            <p className="mt-3 text-sm text-ink-soft">
              {longDate(day.date)}, {service.minutes} minutes.
              {isSaturday(day) ? " Saturday mornings are kept for weddings, so studio visits start at noon." : ""}
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
              {times.map((t) => (
                <label
                  key={t.start}
                  className={`flex min-h-11 items-center justify-center rounded-full text-sm font-semibold ring-1 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-berry ${
                    time === t.start
                      ? "bg-berry text-ivory ring-berry"
                      : t.free
                        ? "cursor-pointer bg-white text-ink ring-gold/35 hover:ring-berry"
                        : "bg-cream/60 text-ink-soft/50 line-through ring-transparent"
                  }`}
                >
                  <input
                    type="radio"
                    name="time"
                    value={t.start}
                    disabled={!t.free}
                    checked={time === t.start}
                    onChange={() => {
                      setTime(t.start);
                      reveal(step4.current);
                    }}
                    className="sr-only"
                  />
                  <span className="sr-only">{t.free ? "" : "Taken: "}</span>
                  {clock(t.start)}
                </label>
              ))}
            </div>
          </>
        ) : (
          <p className="mt-3 text-sm text-ink-soft">Choose a service and a day first.</p>
        )}
      </fieldset>

      <div ref={step4} className={`scroll-mt-28 transition-opacity ${time !== null ? "" : "pointer-events-none opacity-45"}`}>
        <form onSubmit={submit} noValidate>
          <fieldset disabled={time === null}>
            {stepTitle(4, "Your details", time !== null)}
            {service && day && time !== null ? (
              <p className="mt-4 rounded-2xl bg-blush-soft px-4 py-3 text-sm text-ink">
                <strong>{service.name.en}</strong>, {longDate(day.date)} at {clock(time)}, from {money(service.price)}
              </p>
            ) : null}
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Your name" name="name" autoComplete="name" className="sm:col-span-2" />
              <p className="-mb-2 text-xs text-ink-soft sm:col-span-2">Phone or email, whichever suits you.</p>
              <Field label="Phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" />
              <Field label="Email" name="email" type="email" autoComplete="email" />
              <label className="sm:col-span-2">
                <span className="text-sm font-semibold text-ink">Anything we should know? (optional)</span>
                <textarea
                  name="notes"
                  rows={3}
                  placeholder="The occasion, your outfit, sensitive skin..."
                  className="mt-2 block w-full rounded-2xl border-0 bg-white px-4 py-3 text-ink ring-1 ring-gold/40 placeholder:text-ink-soft/60 focus:ring-2 focus:ring-berry"
                />
              </label>
              <div className="sm:col-span-2">
                <SavedLooks />
              </div>
              <p aria-live="polite" className="text-sm font-medium text-berry sm:col-span-2">
                {error}
              </p>
              <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
                <button type="submit" className="btn btn-primary">
                  Confirm my booking
                </button>
                <p className="text-xs text-ink-soft">Free to change up to 24 hours before. Prefer to talk? Call or text {site.phone}.</p>
              </div>
            </div>
          </fieldset>
        </form>
      </div>
    </div>
  );
}

function Field({ label, className = "", ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={className}>
      <span className="text-sm font-semibold text-ink">{label}</span>
      <input
        {...props}
        className="mt-2 block min-h-12 w-full rounded-2xl border-0 bg-white px-4 text-ink ring-1 ring-gold/40 focus:ring-2 focus:ring-berry"
      />
    </label>
  );
}
