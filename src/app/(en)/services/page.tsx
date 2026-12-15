import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon, SparkIcon } from "@/components/Icons";
import { Photo } from "@/components/Photo";
import { GiftCards } from "@/components/services/GiftCards";
import { ServiceMenu } from "@/components/services/ServiceMenu";
import { cleanKit, onLocation } from "@/data/services";
import { bookHref, plannerHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Services & Prices | ${site.name}, ${site.town}`,
  description: `Bridal, event and studio makeup${site.offersHair ? " and hair" : ""}, and one-to-one lessons, with prices. ${site.name}, ${site.town}, Illinois.`,
};

export default function ServicesPage() {
  return (
    <main id="main">
      <section className="relative overflow-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-blush/40 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl items-end gap-10 px-5 pb-10 pt-10 md:grid-cols-[1.4fr_1fr] md:pt-16">
          <div>
            <p className="eyebrow">Services &amp; prices</p>
            <h1 className="display mt-3 text-5xl text-ink md:text-7xl">
              Every look, <em className="font-normal text-berry">clearly priced.</em>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">
              No rate sheet to request and no waiting for a quote. These are our starting prices; for a wedding, the planner adds it all up
              for you.
            </p>
          </div>
          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-[2rem] ring-1 ring-gold/30 md:block">
            <Photo
              name="product-pink-brushes"
              alt="Rose-gold makeup brushes, blush and lipsticks on a peach background"
              sizes="35vw"
              priority
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <ServiceMenu />
        <div className="mt-8 grid gap-4 md:grid-cols-[1.3fr_1fr]">
          <div className="rounded-[2rem] bg-blush-soft p-6 md:p-8">
            <h2 className="display text-2xl text-ink">On location</h2>
            <ul className="mt-3 space-y-2 text-ink-soft">
              {onLocation.map((l) => (
                <li key={l} className="flex gap-2">
                  <SparkIcon className="mt-1 h-3.5 w-3.5 shrink-0 text-berry" />
                  {l}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-between gap-4 rounded-[2rem] bg-ink p-6 text-ivory md:p-8">
            <div>
              <h2 className="display text-2xl">Planning a wedding?</h2>
              <p className="mt-2 text-ivory/75">See the whole morning and the total for your party in a minute.</p>
            </div>
            <Link href={plannerHref} className="btn btn-light self-start">
              Plan my morning
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-24">
          <div className="reveal max-w-2xl">
            <p className="eyebrow">The clean kit promise</p>
            <h2 className="display mt-3 text-4xl text-ink md:text-5xl">
              Beautiful, and <em className="font-normal text-berry">properly clean.</em>
            </h2>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cleanKit.map((c) => (
              <li key={c.title} className="reveal rounded-[2rem] bg-ivory p-6 ring-1 ring-gold/25">
                <SparkIcon className="h-5 w-5 text-berry" />
                <h3 className="display mt-3 text-xl text-ink">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-20 md:grid-cols-[1.2fr_1fr] md:py-24">
        <GiftCards />
        <div className="flex flex-col justify-center rounded-[2.5rem] bg-white p-8 ring-1 ring-gold/25 md:p-12">
          <h2 className="display text-3xl text-ink">Ready when you are.</h2>
          <p className="mt-3 text-ink-soft">Book a studio visit online, or call or text and we will find you a time.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href={bookHref} className="btn btn-primary">
              Book a studio visit
            </Link>
            <a href={site.phoneHref} className="btn btn-ghost">
              {site.phone}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
