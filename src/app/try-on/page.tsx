import type { Metadata } from "next";
import { TryOn } from "@/components/tryon/TryOn";
import { site } from "@/lib/site";

/**
 * STAGE 4 TEST PAGE. Not in the menu and not linked from anywhere: the live
 * try-on is tested on real phones here first, and only joins the site if it
 * looks genuinely good. The speed line under the controls is for that testing.
 */
export const metadata: Metadata = {
  title: `Live Try-On (test) | ${site.name}`,
  description: "Try lip colours and blush on your own face, live, with your phone camera. Nothing is uploaded.",
};

export default function TryOnPage() {
  return (
    <main id="main">
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-10 md:pt-14">
        <p className="inline-flex rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-gold-deep">Test version</p>
        <h1 className="display mt-4 text-4xl text-ink md:text-6xl">
          Try a colour <em className="font-normal text-berry">before you sit down.</em>
        </h1>
        <p className="mt-4 max-w-xl text-ink-soft">
          Lip colours and blush on your own face, live. Works best in daylight, facing a window, with your hair away from your face.
        </p>
        <div className="mt-10">
          <TryOn debug />
        </div>
      </section>
    </main>
  );
}
