import { StarIcon } from "@/components/Icons";
import { reviews } from "@/data/home";
import { site } from "@/lib/site";

export function Reviews() {
  return (
    <section id="reviews" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Kind words</p>
          <h2 className="display mt-3 text-4xl text-ink md:text-6xl">
            Loved in <em className="font-normal text-berry">every language.</em>
          </h2>
        </div>
        <div className="flex items-center gap-4 rounded-full bg-white px-5 py-3 shadow-sm ring-1 ring-gold/25">
          <span className="display text-4xl text-ink">{site.rating.score}</span>
          <span>
            <span className="flex text-gold" aria-hidden="true">
              {Array.from({ length: 5 }, (_, i) => (
                <StarIcon key={i} />
              ))}
            </span>
            <span className="text-sm text-ink-soft">{site.rating.count} reviews</span>
          </span>
        </div>
      </div>

      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {reviews.map((r) => (
          <li
            key={r.name}
            className="reveal flex flex-col rounded-[2rem] bg-white p-7 shadow-[0_24px_50px_-34px_rgb(42_27_34/0.45)] ring-1 ring-gold/20"
          >
            <span className="display text-6xl leading-none text-blush-deep" aria-hidden="true">
              &ldquo;
            </span>
            <blockquote className="-mt-4 flex-1">
              <p lang={r.lang} className="display text-xl leading-snug text-ink">
                {r.quote}
              </p>
              {r.translation ? <p className="mt-3 text-sm italic text-ink-soft">{r.translation}</p> : null}
            </blockquote>
            <p className="mt-6 text-sm">
              <span className="font-semibold text-ink">{r.name}</span>
              <span className="text-ink-soft"> &middot; {r.detail}</span>
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center text-xs text-ink-soft">Demo reviews, written for this fictional studio.</p>
    </section>
  );
}
