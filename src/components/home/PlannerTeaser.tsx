import Link from "next/link";
import { ClockFace } from "@/components/ClockFace";
import { ArrowIcon } from "@/components/Icons";
import { money } from "@/data/prices";
import { buildPlan, clock, defaultInput, keyMoments, whoLine } from "@/lib/planner";
import { plannerHref, site } from "@/lib/site";

/** A preview of the wedding-morning planner: one sample morning, laid out the way the planner shows it. */
export function PlannerTeaser() {
  const input = defaultInput(site.offersHair);
  const plan = buildPlan(input, site.offersHair);
  const moments = keyMoments(plan);
  return (
    <section id="planner" className="relative overflow-clip bg-ink text-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-10 h-[30rem] w-[30rem] rounded-full bg-berry/50 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
        <div className="reveal">
          <p className="eyebrow !text-blush">Plan your Blush Hour</p>
          <h2 className="display mt-3 text-4xl md:text-6xl">
            Your wedding morning, <em className="font-normal text-blush">timed to the minute.</em>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ivory/75">
            Tell us when you need to be ready and who is getting glam. We map the whole morning, chair by chair, and show you the estimate
            before you even ask.
          </p>
          <ul className="mt-6 space-y-2 text-ivory/85">
            <li>&#10022;&nbsp; See when every person sits down</li>
            <li>&#10022;&nbsp; Know the cost before you enquire</li>
            <li>&#10022;&nbsp; Send the whole plan with one tap</li>
          </ul>
          <Link href={plannerHref} className="btn btn-light mt-8">
            Plan my morning
            <ArrowIcon />
          </Link>
        </div>

        <div className="reveal relative">
          <ClockFace
            detailed
            spin
            hour={2}
            minute={0}
            className="absolute -right-6 -top-14 hidden h-44 w-40 opacity-90 drop-shadow-2xl md:block"
          />
          <div className="rounded-[2rem] bg-ivory p-6 text-ink shadow-2xl ring-1 ring-gold/40 md:p-8">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-berry">Sample morning</p>
                <p className="display mt-1 text-2xl">Ready by {clock(plan.readyBy)}</p>
                <p className="text-sm text-ink-soft">{whoLine(input)}</p>
              </div>
            </div>
            <ol className="mt-6 space-y-0">
              {moments.map((s) => (
                <li key={`${s.time}-${s.who}-${s.what}`} className="relative grid grid-cols-[3.6rem_1fr] gap-3 pb-4">
                  <span className="pt-0.5 text-sm font-semibold tabular-nums text-berry">{clock(s.time).replace(/ [ap]m$/, "")}</span>
                  <div className="relative border-l-2 border-blush pl-4">
                    <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full border-2 border-ivory bg-berry" />
                    <p className="font-semibold">{s.who}</p>
                    <p className="text-sm text-ink-soft">{s.what}</p>
                  </div>
                </li>
              ))}
              <li className="grid grid-cols-[3.6rem_1fr] gap-3">
                <span className="text-sm font-semibold tabular-nums text-berry">{clock(plan.readyBy).replace(/ [ap]m$/, "")}</span>
                <p className="display rounded-xl bg-blush-soft px-4 py-2 text-lg text-berry-deep">Everyone ready. Photos!</p>
              </li>
            </ol>
            <div className="gold-rule my-5" />
            <div className="flex items-center justify-between">
              <span className="text-sm text-ink-soft">Estimate, trial included</span>
              <span className="display text-2xl text-ink">from {money(plan.total)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
