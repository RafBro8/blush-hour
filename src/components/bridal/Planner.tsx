"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import { ClockFace } from "@/components/ClockFace";
import { money, townName, travel } from "@/data/prices";
import { localize, plPlural, type Locale } from "@/lib/i18n";
import { buildPlan, clock, decodePlan, defaultInput, encodePlan, whoLine, type PlanInput, type Service } from "@/lib/planner";
import { site } from "@/lib/site";
import { CheckDate } from "./CheckDate";
import { MorningChart } from "./MorningChart";

const words = {
  en: {
    form: "Your wedding morning",
    readyLegend: "Ready-by time",
    readyBy: "Everyone ready by",
    readyHint: "When the photographer starts, or when you leave for the ceremony.",
    earlier: "15 minutes earlier",
    later: "15 minutes later",
    who: "Who is getting ready",
    bride: "The bride",
    brideHint: "Makeup with lashes, always last in the chair so it is freshest for photos.",
    bridalHair: "Bridal hair",
    airbrush: "Airbrush finish",
    bridesmaids: "Bridesmaids",
    lashes: "Lashes for the bridesmaids",
    family: "Mums and family",
    flowerGirls: "Flower girls",
    trialLegend: "Trial and venue",
    trial: "Bridal trial in the studio",
    trialHint: "Recommended, six to ten weeks before.",
    where: "Where you are getting ready",
    from: "from",
    myMorning: "My morning",
    morning: "Your morning",
    yourHour: "Your Blush Hour",
    ready: "Ready by",
    arrives: "Team arrives",
    team: "Your team",
    artists: (n: number) => `${n} ${n === 1 ? "artist" : "artists"}`,
    chairList: "Chair by chair",
    showAll: (n: number) => `Show all ${n} chair times`,
    showLess: "Show less",
    kind: { makeup: "makeup", hair: "hair" },
    until: (chair: string, end: string) => `${chair}, until ${end}`,
    touchUps: "Touch-ups, dress and photos",
    everyone: "everyone",
    done: "Everyone ready. Go and get married!",
    estimateLabel: "Estimate",
    estimate: "Your estimate",
    total: "Estimated total",
    small: "An estimate from our starting prices. We confirm the final price when you check your date.",
    check: "Check my date",
    shareButton: "Share with my bridesmaids",
    pdf: "Save as PDF",
    shareTitle: `${site.name} wedding morning`,
    shareText: (time: string, who: string) => `Our wedding morning: ready by ${time}, ${who}.`,
    copied: "Link copied. Send it to your bridesmaids.",
    fewer: (title: string) => `One fewer: ${title.toLowerCase()}`,
    more: (title: string) => `One more: ${title.toLowerCase()}`,
    services: (title: string) => `${title}: services`,
    options: { makeup: "Makeup", hair: "Hair", both: "Both" },
  },
  pl: {
    form: "Twój poranek ślubu",
    readyLegend: "Godzina gotowości",
    readyBy: "Wszystko gotowe na",
    readyHint: "Kiedy zaczyna fotograf albo kiedy wyjeżdżacie na ceremonię.",
    earlier: "15 minut wcześniej",
    later: "15 minut później",
    who: "Kto się szykuje",
    bride: "Panna młoda",
    brideHint: "Makijaż z rzęsami, zawsze na końcu, żeby na zdjęciach był najświeższy.",
    bridalHair: "Fryzura ślubna",
    airbrush: "Wykończenie aerografem",
    bridesmaids: "Druhny",
    lashes: "Rzęsy dla druhen",
    family: "Mamy i rodzina",
    flowerGirls: "Dziewczynki z kwiatami",
    trialLegend: "Próba i miejsce",
    trial: "Makijaż próbny w studiu",
    trialHint: "Polecamy, sześć do dziesięciu tygodni przed ślubem.",
    where: "Gdzie się szykujecie",
    from: "od",
    myMorning: "Poranek",
    morning: "Twój poranek",
    yourHour: "Twoja Blush Hour",
    ready: "Wszystko gotowe na",
    arrives: "Przyjazd zespołu",
    team: "Twój zespół",
    artists: (n: number) => `${n} ${plPlural(n, "osoba", "osoby", "osób")}`,
    chairList: "Fotel po fotelu",
    showAll: (n: number) => `Pokaż cały plan (${n})`,
    showLess: "Pokaż mniej",
    kind: { makeup: "makijaż", hair: "fryzura" },
    until: (chair: string, end: string) => `${chair}, do ${end}`,
    touchUps: "Poprawki, ubieranie i zdjęcia",
    everyone: "wszyscy",
    done: "Wszystko gotowe. Czas na ślub!",
    estimateLabel: "Wycena",
    estimate: "Twoja wycena",
    total: "Szacowana suma",
    small: "Wycena na podstawie naszych cen wyjściowych. Ostateczną cenę potwierdzamy przy sprawdzaniu terminu.",
    check: "Sprawdź termin",
    shareButton: "Wyślij druhnom",
    pdf: "Zapisz jako PDF",
    shareTitle: `${site.name}: poranek ślubu`,
    shareText: (time: string, who: string) => `Nasz poranek ślubu: wszystko gotowe na ${time}, ${who}.`,
    copied: "Link skopiowany. Wyślij go druhnom.",
    fewer: (title: string) => `Jedna osoba mniej: ${title.toLowerCase()}`,
    more: (title: string) => `Jedna osoba więcej: ${title.toLowerCase()}`,
    services: (title: string) => `${title}: usługi`,
    options: { makeup: "Makijaż", hair: "Fryzura", both: "Oba" },
  },
};
type Words = (typeof words)["en"];

const EARLIEST = 8 * 60;
const LATEST = 20 * 60;

/**
 * "Plan your Blush Hour": answers on the left, the morning and the estimate
 * on the right, recalculated on every change. A shared link (?r=...) opens
 * the same plan; it holds only times and counts, never names or contacts.
 */
export function Planner({ locale }: { locale: Locale }) {
  const t = words[locale];
  const hair = site.offersHair;
  const [input, setInput] = useState<PlanInput>(() => defaultInput(hair));
  const [showAll, setShowAll] = useState(false);
  const [shared, setShared] = useState("");
  const [checking, setChecking] = useState(false);

  // Open a shared plan from the address.
  useEffect(() => {
    if (window.location.search) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reading the address once after hydration
      setInput(decodePlan(window.location.search, defaultInput(hair)));
    }
  }, [hair]);

  // Keep the address in step with the plan (the same ?r=... a shared link uses),
  // so the EN | PL switch and a reload keep it. The untouched plan has no query.
  useEffect(() => {
    const query = encodePlan(input);
    const search = query === encodePlan(defaultInput(hair)) ? "" : `?${query}`;
    if (window.location.search !== search)
      window.history.replaceState(null, "", `${window.location.pathname}${search}${window.location.hash}`);
  }, [input, hair]);

  const plan = useMemo(() => buildPlan(input, hair, locale), [input, hair, locale]);
  const set = (patch: Partial<PlanInput>) => setInput((p) => ({ ...p, ...patch }));
  // A long morning folds its middle away, keeping the first chairs and the bride's turn in view.
  const folded = !showAll && plan.slots.length > 7;
  const visible = folded ? [...plan.slots.slice(0, 3), ...plan.slots.slice(-3)] : plan.slots;

  const share = async () => {
    const url = `${window.location.origin}${localize("/bridal", locale)}?${encodePlan(input)}#planner`;
    const text = t.shareText(clock(plan.readyBy, locale), whoLine(input, locale).toLowerCase());
    try {
      if (navigator.share) {
        await navigator.share({ title: t.shareTitle, text, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setShared(t.copied);
    } catch {
      setShared("");
    }
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,26rem)_1fr] print:block">
      {/* ---------- the questions ---------- */}
      <form className="space-y-4 print:hidden" onSubmit={(e) => e.preventDefault()} aria-label={t.form}>
        <fieldset className="rounded-[2rem] bg-white p-6 ring-1 ring-gold/25">
          <legend className="sr-only">{t.readyLegend}</legend>
          <p className="text-sm font-semibold text-ink">{t.readyBy}</p>
          <p className="text-xs text-ink-soft">{t.readyHint}</p>
          <div className="mt-4 flex items-center gap-5">
            <ClockFace
              hour={Math.floor(input.readyBy / 60)}
              minute={input.readyBy % 60}
              detailed
              className="h-24 w-[5.5rem] shrink-0 drop-shadow-lg"
            />
            <div className="flex-1">
              <output aria-live="polite" className="display block text-4xl text-ink">
                {clock(input.readyBy, locale)}
              </output>
              <div className="mt-2 flex gap-2">
                <StepButton
                  label={t.earlier}
                  disabled={input.readyBy <= EARLIEST}
                  onClick={() => set({ readyBy: Math.max(EARLIEST, input.readyBy - 15) })}
                >
                  &minus;
                </StepButton>
                <StepButton
                  label={t.later}
                  disabled={input.readyBy >= LATEST}
                  onClick={() => set({ readyBy: Math.min(LATEST, input.readyBy + 15) })}
                >
                  +
                </StepButton>
              </div>
            </div>
          </div>
        </fieldset>

        <fieldset className="space-y-5 rounded-[2rem] bg-white p-6 ring-1 ring-gold/25">
          <legend className="sr-only">{t.who}</legend>
          <p className="text-sm font-semibold text-ink">{t.who}</p>

          <div className="rounded-2xl bg-blush-soft p-4">
            <p className="font-semibold text-ink">{t.bride}</p>
            <p className="text-xs text-ink-soft">{t.brideHint}</p>
            <div className="mt-3 space-y-2">
              {hair ? (
                <Toggle label={t.bridalHair} checked={input.bride.hair} onChange={(v) => set({ bride: { ...input.bride, hair: v } })} />
              ) : null}
              <Toggle label={t.airbrush} checked={input.bride.airbrush} onChange={(v) => set({ bride: { ...input.bride, airbrush: v } })} />
            </div>
          </div>

          <Group
            title={t.bridesmaids}
            t={t}
            count={input.bridesmaids.count}
            max={12}
            onCount={(count) => set({ bridesmaids: { ...input.bridesmaids, count } })}
            service={input.bridesmaids.service}
            onService={(service) => set({ bridesmaids: { ...input.bridesmaids, service } })}
          >
            {input.bridesmaids.count && (!hair || input.bridesmaids.service !== "hair") ? (
              <Toggle
                label={t.lashes}
                checked={input.bridesmaids.lashes}
                onChange={(v) => set({ bridesmaids: { ...input.bridesmaids, lashes: v } })}
              />
            ) : null}
          </Group>
          <Group
            title={t.family}
            t={t}
            count={input.family.count}
            max={6}
            onCount={(count) => set({ family: { ...input.family, count } })}
            service={input.family.service}
            onService={(service) => set({ family: { ...input.family, service } })}
          />
          <Group
            title={t.flowerGirls}
            t={t}
            count={input.flowerGirls.count}
            max={6}
            onCount={(count) => set({ flowerGirls: { ...input.flowerGirls, count } })}
            service={input.flowerGirls.service}
            onService={(service) => set({ flowerGirls: { ...input.flowerGirls, service } })}
          />
        </fieldset>

        <fieldset className="space-y-4 rounded-[2rem] bg-white p-6 ring-1 ring-gold/25">
          <legend className="sr-only">{t.trialLegend}</legend>
          <Toggle label={t.trial} hint={t.trialHint} checked={input.trial} onChange={(v) => set({ trial: v })} />
          <label className="block">
            <span className="text-sm font-semibold text-ink">{t.where}</span>
            <select
              value={input.town}
              onChange={(e) => set({ town: e.target.value })}
              className="mt-2 block min-h-12 w-full rounded-2xl border-0 bg-ivory px-4 text-ink ring-1 ring-gold/40 focus:ring-2 focus:ring-berry"
            >
              {travel.map((v) => (
                <option key={v.town} value={v.town}>
                  {townName(v.town, locale)}
                </option>
              ))}
            </select>
          </label>
        </fieldset>

        {/* On a phone the morning sits below the questions: this keeps the answer in sight while tapping. */}
        <div className="sticky bottom-[5.25rem] z-10 md:bottom-4 lg:hidden">
          <a
            href="#morning"
            className="flex items-center justify-between gap-3 rounded-full bg-ink py-2 pl-5 pr-2 text-ivory shadow-[0_16px_30px_-12px_rgb(42_27_34/0.7)]"
          >
            <span className="whitespace-nowrap text-sm">
              {clock(plan.readyBy, locale)} &middot;{" "}
              <strong className="font-semibold text-blush">
                {t.from} {money(plan.total, locale)}
              </strong>
            </span>
            <span className="whitespace-nowrap rounded-full bg-ivory px-4 py-2 text-sm font-semibold text-ink">{t.myMorning} &darr;</span>
          </a>
        </div>
      </form>

      {/* ---------- the morning ---------- */}
      <div className="space-y-4">
        <section
          id="morning"
          aria-label={t.morning}
          className="rounded-[2rem] bg-ivory p-6 shadow-[0_30px_60px_-40px_rgb(42_27_34/0.5)] ring-1 ring-gold/30 md:p-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-berry">{t.yourHour}</p>
              <h3 className="display mt-1 text-3xl text-ink">
                {t.ready} {clock(plan.readyBy, locale)}
              </h3>
              <p className="text-sm text-ink-soft">{whoLine(input, locale)}</p>
            </div>
            <dl className="flex gap-5 text-sm">
              <div>
                <dt className="text-ink-soft">{t.arrives}</dt>
                <dd className="display text-xl text-ink">{clock(plan.arrive, locale)}</dd>
              </div>
              <div>
                <dt className="text-ink-soft">{t.team}</dt>
                <dd className="display text-xl text-ink">{t.artists(plan.team.makeup + plan.team.hair)}</dd>
              </div>
            </dl>
          </div>

          <MorningChart plan={plan} locale={locale} />

          <ol className="mt-6" aria-label={t.chairList}>
            {visible.map((s, i) => (
              <Fragment key={`${s.person}-${s.kind}`}>
                {folded && i === 3 ? (
                  <li className="pb-3 pl-[5.35rem] print:hidden">
                    <button
                      type="button"
                      onClick={() => setShowAll(true)}
                      className="text-sm font-semibold text-berry underline underline-offset-4"
                    >
                      {t.showAll(plan.slots.length)}
                    </button>
                  </li>
                ) : null}
                <li className="grid grid-cols-[4.6rem_1fr] gap-3 pb-3">
                  <span className="pt-0.5 text-sm font-semibold tabular-nums text-berry">{clock(s.start, locale)}</span>
                  <div className={`relative border-l-2 pl-4 ${s.kind === "makeup" ? "border-berry/40" : "border-gold"}`}>
                    <span
                      className={`absolute -left-[7px] top-1.5 h-3 w-3 rounded-full border-2 border-ivory ${s.bride ? "bg-berry" : s.kind === "makeup" ? "bg-blush-deep" : "bg-gold"}`}
                    />
                    <p className="font-semibold text-ink">
                      {s.person} <span className="font-normal text-ink-soft">&middot; {t.kind[s.kind]}</span>
                    </p>
                    <p className="text-xs text-ink-soft">{t.until(s.chair, clock(s.end, locale))}</p>
                  </div>
                </li>
              </Fragment>
            ))}
            {showAll && plan.slots.length > 7 ? (
              <li className="pb-3 pl-[5.35rem] print:hidden">
                <button
                  type="button"
                  onClick={() => setShowAll(false)}
                  className="text-sm font-semibold text-berry underline underline-offset-4"
                >
                  {t.showLess}
                </button>
              </li>
            ) : null}
            <li className="grid grid-cols-[4.6rem_1fr] gap-3 pb-3">
              <span className="text-sm font-semibold tabular-nums text-berry">{clock(plan.touchUps, locale)}</span>
              <p className="border-l-2 border-gold/50 pl-4 font-semibold text-ink">
                {t.touchUps} <span className="font-normal text-ink-soft">&middot; {t.everyone}</span>
              </p>
            </li>
            <li className="grid grid-cols-[4.6rem_1fr] gap-3">
              <span className="text-sm font-semibold tabular-nums text-berry">{clock(plan.readyBy, locale)}</span>
              <p className="display rounded-xl bg-blush-soft px-4 py-2 text-lg text-berry-deep">{t.done}</p>
            </li>
          </ol>
        </section>

        <section aria-label={t.estimateLabel} className="rounded-[2rem] bg-white p-6 ring-1 ring-gold/25 md:p-8">
          <h3 className="display text-2xl text-ink">{t.estimate}</h3>
          <dl className="mt-4 space-y-2 text-sm">
            {plan.lines.map((l) => (
              <div key={l.label} className="flex justify-between gap-4">
                <dt className="text-ink-soft">{l.label}</dt>
                <dd className="shrink-0 font-semibold tabular-nums text-ink">
                  {l.amount === null ? l.note : l.amount === 0 ? l.note : money(l.amount, locale)}
                </dd>
              </div>
            ))}
          </dl>
          <div className="gold-rule my-4" />
          <div className="flex items-baseline justify-between">
            <span className="font-semibold text-ink">{t.total}</span>
            <span className="display whitespace-nowrap text-3xl text-berry">
              {t.from} {money(plan.total, locale)}
            </span>
          </div>
          <p className="mt-2 text-xs text-ink-soft">{t.small}</p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap print:hidden">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setChecking(true)}
              aria-expanded={checking}
              aria-controls="check-date"
            >
              {t.check}
            </button>
            <button type="button" className="btn btn-ghost" onClick={share}>
              {t.shareButton}
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => window.print()}>
              {t.pdf}
            </button>
          </div>
          <p aria-live="polite" className="mt-2 min-h-5 text-sm text-berry">
            {shared}
          </p>
        </section>

        {checking ? <CheckDate plan={plan} input={input} locale={locale} onClose={() => setChecking(false)} /> : null}
      </div>
    </div>
  );
}

function StepButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex h-11 w-14 items-center justify-center rounded-full bg-ivory text-2xl text-ink ring-1 ring-gold/50 transition-colors hover:bg-blush-soft disabled:opacity-40"
    >
      {children}
    </button>
  );
}

function Toggle({ label, hint, checked, onChange }: { label: string; hint?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-4 text-left"
    >
      <span>
        <span className="block text-sm font-medium text-ink">{label}</span>
        {hint ? <span className="block text-xs text-ink-soft">{hint}</span> : null}
      </span>
      <span className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${checked ? "bg-berry" : "bg-ink/15"}`}>
        <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-[left] ${checked ? "left-6" : "left-1"}`} />
      </span>
    </button>
  );
}

function Group({
  title,
  t,
  count,
  max,
  onCount,
  service,
  onService,
  children,
}: {
  title: string;
  t: Words;
  count: number;
  max: number;
  onCount: (n: number) => void;
  service: Service;
  onService: (s: Service) => void;
  children?: React.ReactNode;
}) {
  const options = (["makeup", "hair", "both"] as const).map((value) => ({ value, label: t.options[value] }));
  return (
    <div className="space-y-3 border-t border-gold/25 pt-4">
      <div className="flex items-center justify-between gap-4">
        <p className="font-semibold text-ink">{title}</p>
        <div className="flex items-center gap-2">
          <StepButton label={t.fewer(title)} disabled={count <= 0} onClick={() => onCount(count - 1)}>
            &minus;
          </StepButton>
          <output aria-label={`${title}: ${count}`} className="display w-8 text-center text-2xl text-ink">
            {count}
          </output>
          <StepButton label={t.more(title)} disabled={count >= max} onClick={() => onCount(count + 1)}>
            +
          </StepButton>
        </div>
      </div>
      {count > 0 && site.offersHair ? (
        <div
          role="radiogroup"
          aria-label={t.services(title)}
          className="grid grid-cols-3 gap-1 rounded-full bg-ivory p-1 ring-1 ring-gold/30"
        >
          {options.map((o) => (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={service === o.value}
              onClick={() => onService(o.value)}
              className={`min-h-10 rounded-full text-sm font-semibold transition-colors ${service === o.value ? "bg-berry text-white" : "text-ink-soft hover:text-ink"}`}
            >
              {o.label}
            </button>
          ))}
        </div>
      ) : null}
      {count > 0 ? children : null}
    </div>
  );
}
