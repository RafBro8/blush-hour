import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";
import { Gallery } from "@/components/gallery/Gallery";
import { HeartIcon } from "@/components/gallery/HeartButton";
import { bookHref, plannerHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Makeup Gallery: Bridal, Soft & Full Glam | ${site.name}`,
  description: `Bridal, soft glam and full glam looks${site.offersHair ? " and bridal hair" : ""} from ${site.name} in ${site.town}. Save the looks you love and bring them to your booking.`,
};

export default function GalleryPage() {
  return (
    <main id="main">
      <section className="relative overflow-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-blush/40 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl items-end gap-8 px-5 pb-10 pt-10 md:grid-cols-[1.5fr_1fr] md:pt-16">
          <div>
            <p className="eyebrow">The gallery</p>
            <h1 className="display mt-3 text-5xl text-ink md:text-7xl">
              Find the look <em className="font-normal text-berry">that feels like you.</em>
            </h1>
          </div>
          <div className="flex items-start gap-3 rounded-[1.5rem] bg-blush-soft p-5 ring-1 ring-gold/30">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-berry text-ivory">
              <HeartIcon filled className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm leading-relaxed text-ink-soft">
                <strong className="text-ink">Tap the heart</strong> on the looks you love. They collect on your Look board and come with
                your booking, so your artist sees them before you sit down.
              </p>
              <Link
                href="/try-on"
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-berry underline-offset-4 hover:underline"
              >
                Or try a colour on live
                <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <Gallery />
      </section>

      <section className="px-5 pb-20 md:pb-28">
        <div className="reveal mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-[2.5rem] bg-ink p-8 text-ivory md:flex-row md:items-center md:p-12">
          <div>
            <h2 className="display text-3xl md:text-4xl">Seen something you love?</h2>
            <p className="mt-2 max-w-md text-ivory/75">
              Every look is adjusted to your face, your skin and your day. Bring your favourites along.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href={bookHref} className="btn btn-light">
              Book a studio visit
            </Link>
            <Link href={plannerHref} className="btn btn-outline-light">
              Plan my wedding morning
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
