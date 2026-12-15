import type { Metadata } from "next";
import { TryOn } from "@/components/tryon/TryOn";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Live Makeup Try-On: Lip Colour & Blush | ${site.name}`,
  description: `Try lip colours and blush on your own face, live, with your phone camera, then book with the look you like. Nothing is uploaded. ${site.name}, ${site.town}.`,
};

export default function TryOnPage() {
  return (
    <main id="main">
      <section className="relative overflow-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-blush/40 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-10 md:pt-16">
          <p className="eyebrow">Live try-on</p>
          <h1 className="display mt-3 text-5xl text-ink md:text-7xl">
            Try a colour <em className="font-normal text-berry">before you sit down.</em>
          </h1>
          <p className="mt-4 max-w-xl text-lg text-ink-soft">
            Lip colours and blush on your own face, live. Found one you like? Book with it, and your artist will have it ready. Works best
            in daylight, facing a window.
          </p>
          <div className="mt-10">
            <TryOn />
          </div>
          <p className="mt-10 max-w-2xl text-sm text-ink-soft">
            The try-on is a guide, not a promise: screens and light change how colour looks. Your artist matches the real shade to your skin
            in the chair.
          </p>
        </div>
      </section>
    </main>
  );
}
