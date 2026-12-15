"use client";

import { useEffect, useRef, useState } from "react";
import { SavedLooks } from "@/components/gallery/SavedLooks";
import { money } from "@/data/prices";
import { useLookBoard } from "@/lib/lookboard";
import { describeLook, useTryOnLook } from "@/lib/tryonLook";
import { clock, whoLine, type Plan, type PlanInput } from "@/lib/planner";
import { site } from "@/lib/site";

type Props = { plan: Plan; input: PlanInput; onClose: () => void };

/**
 * "Check my date": the enquiry that carries the whole plan with it.
 * Demo only: nothing is sent and contact details are never saved in the browser.
 */
export function CheckDate({ plan, input, onClose }: Props) {
  const [sent, setSent] = useState<{ date: string; name: string } | null>(null);
  const [error, setError] = useState("");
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
    if (!date || !name) return setError("Please add your wedding date and your name.");
    if (!phone && !email) return setError("Please add a phone number or an email address, so we can reply.");
    setError("");
    setSent({ date, name: name.split(" ")[0] });
  };

  const nice = (d: string) =>
    new Date(`${d}T12:00:00`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });

  if (sent) {
    return (
      <section ref={box} id="check-date" aria-live="polite" className="rounded-[2rem] bg-berry p-6 text-ivory md:p-8">
        <p className="eyebrow !text-blush">Plan sent</p>
        <h3 className="display mt-2 text-3xl">Thank you, {sent.name}!</h3>
        <p className="mt-3 text-ivory/85">
          Your morning for {nice(sent.date)} is with {site.name}: ready by {clock(plan.readyBy)}, {whoLine(input).toLowerCase()}, estimated
          from {money(plan.total)}.
          {board.looks.length ? ` Your ${board.looks.length} saved ${board.looks.length === 1 ? "look is" : "looks are"} with it too.` : ""}
          {tryOn.look ? ` Your try-on colours (${describeLook(tryOn.look)}) too.` : ""} We reply within one working day, usually much
          sooner.
        </p>
        <p className="mt-4 rounded-2xl bg-ivory/10 px-4 py-3 text-sm text-ivory/80">Demo site: nothing was sent and nothing was saved.</p>
        <button type="button" onClick={onClose} className="btn btn-light mt-5">
          Done
        </button>
      </section>
    );
  }

  return (
    <section ref={box} id="check-date" className="rounded-[2rem] bg-white p-6 ring-2 ring-berry/40 md:p-8 print:hidden">
      <h3 className="display text-2xl text-ink">Check my date</h3>
      <p className="mt-1 text-sm text-ink-soft">Your whole plan goes with this message, so there is nothing to explain twice.</p>
      <form onSubmit={submit} noValidate className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field label="Wedding date" name="date" type="date" min={today} required autoComplete="off" />
        <Field label="Your name" name="name" required autoComplete="name" />
        <p className="-mb-2 text-xs text-ink-soft sm:col-span-2">Phone or email, whichever suits you.</p>
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" />
        <Field label="Email" name="email" type="email" autoComplete="email" />
        <label className="sm:col-span-2">
          <span className="text-sm font-semibold text-ink">Anything else? (optional)</span>
          <textarea
            name="notes"
            rows={3}
            placeholder="Venue, dress colour, the look you are dreaming of..."
            className="mt-2 block w-full rounded-2xl border-0 bg-ivory px-4 py-3 text-ink ring-1 ring-gold/40 placeholder:text-ink-soft/60 focus:ring-2 focus:ring-berry"
          />
        </label>
        <div className="sm:col-span-2">
          <SavedLooks />
        </div>
        <p aria-live="polite" className="text-sm font-medium text-berry sm:col-span-2">
          {error}
        </p>
        <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
          <button type="submit" className="btn btn-primary">
            Send my plan
          </button>
          <button type="button" onClick={onClose} className="btn btn-ghost">
            Not now
          </button>
        </div>
      </form>
    </section>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label>
      <span className="text-sm font-semibold text-ink">{label}</span>
      <input
        {...props}
        className="mt-2 block min-h-12 w-full rounded-2xl border-0 bg-ivory px-4 text-ink ring-1 ring-gold/40 focus:ring-2 focus:ring-berry"
      />
    </label>
  );
}
