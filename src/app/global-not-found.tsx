import type { Metadata } from "next";
import { site } from "@/lib/site";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Page not found | Blush Hour",
  robots: { index: false, follow: false },
};

/**
 * Any address that matches no page. The site has two page shells (English and
 * Polish), so this one 404 sits outside both; it stays English, with a way
 * into the Polish site.
 */
export default function GlobalNotFound() {
  return (
    <SiteShell locale="en">
      <main id="main" className="mx-auto max-w-2xl px-5 py-24 text-center md:py-32">
        <p className="eyebrow">404</p>
        <h1 className="display mt-3 text-5xl text-ink md:text-6xl">
          This page has <em className="font-normal text-berry">slipped out of frame.</em>
        </h1>
        <p className="mt-4 text-lg text-ink-soft">The address may have changed, or there may be a typo in it.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-primary">
            Back to the home page
          </Link>
          <Link href="/pl" lang="pl" hrefLang="pl" className="btn btn-ghost">
            Strona główna po polsku
          </Link>
        </div>
      </main>
    </SiteShell>
  );
}
