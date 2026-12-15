import type { Metadata } from "next";
import Link from "next/link";
import { AreaMap } from "@/components/book/AreaMap";
import { StudioBooking } from "@/components/book/StudioBooking";
import { ArrowIcon, ChatIcon, PhoneIcon, PinIcon } from "@/components/Icons";
import { money, prices, travel } from "@/data/prices";
import { plannerHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Book a Makeup Appointment in ${site.town} | ${site.name}`,
  description: `Book a studio visit online in a minute, or call or text ${site.phone}. Opening hours, and the towns we travel to for weddings.`,
};

export default function BookPage() {
  return (
    <main id="main">
      <section className="relative overflow-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-blush/40 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-10 md:pt-16">
          <p className="eyebrow">Book and visit</p>
          <h1 className="display mt-3 text-5xl text-ink md:text-7xl">
            Your chair <em className="font-normal text-berry">is ready.</em>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
            Book a studio visit in under a minute. For a wedding, plan your morning first and we will check your date.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-start gap-10 px-5 pb-20 lg:grid-cols-[1fr_20rem]">
        <StudioBooking />
        <aside className="grid gap-4 lg:sticky lg:top-24">
          <div className="rounded-[2rem] bg-ink p-6 text-ivory">
            <h2 className="display text-2xl">Planning a wedding?</h2>
            <p className="mt-2 text-sm text-ivory/75">Wedding mornings are not booked by the hour. Plan yours and see the estimate.</p>
            <Link href={plannerHref} className="btn btn-light mt-4">
              Plan my morning
              <ArrowIcon />
            </Link>
          </div>
          <div className="rounded-[2rem] bg-white p-6 ring-1 ring-gold/25">
            <h2 className="display text-2xl text-ink">Rather talk?</h2>
            <div className="mt-4 grid gap-2">
              <a href={site.phoneHref} className="btn btn-ghost">
                <PhoneIcon className="h-4 w-4" />
                {site.phone}
              </a>
              <a href={site.smsHref} className="btn btn-ghost">
                <ChatIcon className="h-4 w-4" />
                Text us
              </a>
            </div>
            <p className="mt-3 text-xs text-ink-soft">We answer in English and Polish.</p>
          </div>
        </aside>
      </section>

      <section id="visit" className="scroll-mt-20 bg-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.1fr] md:py-24">
          <div>
            <p className="eyebrow">Visit and travel</p>
            <h2 className="display mt-3 text-4xl text-ink md:text-5xl">
              In the studio, <em className="font-normal text-berry">or at your door.</em>
            </h2>
            <p className="mt-4 flex items-start gap-2 text-ink-soft">
              <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-berry" />
              Studio in {site.town}, {site.state}, with free parking at the door. The exact address comes with your booking confirmation.
            </p>

            <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-gold-deep">Opening hours</h3>
            <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[auto_1fr]">
              {site.hours.map((h) => (
                <div key={h.days} className="contents">
                  <dt className="font-semibold text-ink">{h.days}</dt>
                  <dd className="text-ink-soft">{h.time}</dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-gold-deep">Travel for weddings and events</h3>
            <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
              {travel.map((t) => (
                <li key={t.town} className="flex justify-between gap-3 border-b border-gold/25 py-1">
                  <span className="text-ink">{t.town}</span>
                  <span className="font-semibold text-ink-soft">{t.fee === null ? "Ask us" : t.fee === 0 ? "Free" : money(t.fee)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-ink-soft">
              One travel fee per booking, however many artists come. Arrivals before 7:00 am add {money(prices.earlyStart)} per artist.
            </p>
          </div>
          <div className="self-start rounded-[2.5rem] bg-ivory p-5 ring-1 ring-gold/30 md:p-8">
            <AreaMap />
          </div>
        </div>
      </section>
    </main>
  );
}
