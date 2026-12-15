import { steps } from "@/data/home";

export function Steps() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">How it works</p>
          <h2 className="display mt-3 text-4xl text-ink md:text-6xl">
            Three steps to <em className="font-normal text-berry">camera-ready.</em>
          </h2>
        </div>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="reveal relative rounded-[2rem] bg-ivory p-7 ring-1 ring-gold/25">
              <span className="display flex h-14 w-14 items-center justify-center rounded-full bg-blush text-2xl text-berry-deep">
                {i + 1}
              </span>
              <h3 className="display mt-5 text-2xl text-ink">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
