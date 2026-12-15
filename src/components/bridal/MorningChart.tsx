import type { Locale } from "@/lib/i18n";
import { clock, type Plan } from "@/lib/planner";

const words = {
  en: {
    figure: "The morning, chair by chair",
    span: (who: string, kind: string, from: string, to: string) => `${who}, ${kind}: ${from} to ${to}`,
    kind: { makeup: "makeup", hair: "hair" },
    legend: ["Makeup", "Hair", "Bride", "Ready"],
  },
  pl: {
    figure: "Poranek, fotel po fotelu",
    span: (who: string, kind: string, from: string, to: string) => `${who}, ${kind}: od ${from} do ${to}`,
    kind: { makeup: "makijaż", hair: "fryzura" },
    legend: ["Makijaż", "Fryzura", "Panna młoda", "Gotowe"],
  },
};

/**
 * The morning as chair lanes: one row per chair, one bar per person, from
 * the team's arrival to the ready-by time. The bride's bars are berry.
 */
export function MorningChart({ plan, locale }: { plan: Plan; locale: Locale }) {
  const t = words[locale];
  const from = Math.floor(plan.arrive / 60) * 60;
  const to = Math.ceil(plan.readyBy / 60) * 60;
  const span = to - from;
  const pct = (t: number) => `${((t - from) / span) * 100}%`;
  const hours = Array.from({ length: span / 60 + 1 }, (_, i) => from + i * 60);
  const every = hours.length > 8 ? 2 : 1;

  return (
    <figure className="mt-6" aria-label={t.figure}>
      <div className="grid grid-cols-[4.6rem_1fr] gap-x-3">
        <span />
        <div className="relative h-5 text-[0.65rem] text-ink-soft" aria-hidden="true">
          {hours.map((h, i) =>
            i % every === 0 ? (
              // On a phone only every other hour is labelled, so the labels never run into each other.
              <span
                key={h}
                className={`absolute -translate-x-1/2 whitespace-nowrap ${every === 1 && i % 2 ? "max-sm:hidden" : ""}`}
                style={{ left: pct(h) }}
              >
                {locale === "pl" ? clock(h, "pl") : clock(h).replace(":00", "")}
              </span>
            ) : null,
          )}
        </div>
        {plan.lanes.map((lane, li) => (
          <div key={lane.label} className="contents">
            <span className="flex items-center text-xs font-medium text-ink-soft">{lane.short}</span>
            <div className="relative my-1 h-9 rounded-lg bg-cream">
              {hours.map((h) => (
                <span key={h} aria-hidden="true" className="absolute inset-y-0 w-px bg-gold/20" style={{ left: pct(h) }} />
              ))}
              {plan.slots
                .filter((s) => s.lane === li)
                .map((s) => (
                  <span
                    key={`${s.person}-${s.kind}`}
                    title={t.span(s.person, t.kind[s.kind], clock(s.start, locale), clock(s.end, locale))}
                    className={`absolute inset-y-1 flex items-center justify-center overflow-hidden rounded-md text-[0.62rem] font-semibold ${
                      s.bride ? "bg-berry text-white" : lane.kind === "makeup" ? "bg-blush text-berry-deep" : "bg-gold/70 text-ink"
                    }`}
                    style={{ left: `calc(${pct(s.start)} + 1px)`, width: `calc(${((s.end - s.start) / span) * 100}% - 2px)` }}
                  >
                    {/* Bars are too narrow for names on a phone: the colours and the list below tell the story there. */}
                    <span className="truncate px-0.5 max-sm:hidden">{s.short}</span>
                    {s.bride ? (
                      <span aria-hidden="true" className="sm:hidden">
                        &#10022;
                      </span>
                    ) : null}
                  </span>
                ))}
              <span aria-hidden="true" className="absolute inset-y-0 w-0.5 bg-berry" style={{ left: pct(plan.readyBy) }} />
            </div>
          </div>
        ))}
      </div>
      <figcaption className="mt-2 flex flex-wrap gap-x-4 gap-y-1 pl-[5.35rem] text-[0.7rem] text-ink-soft">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-blush" /> {t.legend[0]}
        </span>
        {plan.team.hair ? (
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-gold/70" /> {t.legend[1]}
          </span>
        ) : null}
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-berry" /> {t.legend[2]}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-0.5 bg-berry" /> {t.legend[3]}
        </span>
      </figcaption>
    </figure>
  );
}
