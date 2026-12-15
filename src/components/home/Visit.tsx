import Link from "next/link";
import { ChatIcon, PhoneIcon, PinIcon } from "@/components/Icons";
import { Photo } from "@/components/Photo";
import { bookHref, site } from "@/lib/site";

export function Visit() {
  return (
    <section id="visit" className="px-5 pb-20 md:pb-28">
      <div className="reveal mx-auto grid max-w-6xl overflow-hidden rounded-[2.5rem] bg-blush-soft ring-1 ring-gold/30 md:grid-cols-[1fr_1.1fr]">
        <div className="relative min-h-72">
          <Photo
            name="studio-vanity"
            alt="A softly lit vanity mirror ringed with bulbs in the studio"
            sizes="(min-width: 768px) 45vw, 100vw"
          />
        </div>
        <div className="p-8 md:p-12">
          <p className="eyebrow">Visit the studio</p>
          <h2 className="display mt-3 text-4xl text-ink md:text-5xl">Come in, sit down, glow.</h2>
          <p className="mt-4 flex items-start gap-2 text-ink-soft">
            <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-berry" />
            Studio in {site.town}, {site.state}. On location across the south-west suburbs.
          </p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Areas we travel to">
            {site.serviceArea.map((t) => (
              <li key={t} className="rounded-full bg-ivory px-3 py-1 text-xs font-medium text-ink-soft ring-1 ring-gold/30">
                {t}
              </li>
            ))}
          </ul>

          <dl className="mt-6 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[auto_1fr]">
            {site.hours.map((h) => (
              <div key={h.days} className="contents">
                <dt className="font-semibold text-ink">{h.days}</dt>
                <dd className="text-ink-soft">{h.time}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href={bookHref} className="btn btn-primary">
              Book a studio visit
            </Link>
            <a href={site.phoneHref} className="btn btn-ghost">
              <PhoneIcon className="h-4 w-4" />
              {site.phone}
            </a>
            <a href={site.smsHref} className="btn btn-ghost">
              <ChatIcon className="h-4 w-4" />
              Text us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
