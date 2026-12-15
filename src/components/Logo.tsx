import { ClockFace } from "./ClockFace";

type Props = {
  className?: string;
  tone?: "light" | "dark";
};

/**
 * The Blush Hour wordmark: the "o" of "Hour" is a compact mirror drawn as a
 * clock at glam o'clock. Text stays real text, so it scales crisply and screen
 * readers read "Blush Hour". An alternative "o" drawn in the letters' own ink
 * is kept in docs/logo-alternative.md.
 */
export function Logo({ className = "", tone = "light" }: Props) {
  const ink = tone === "dark" ? "text-ivory" : "text-ink";
  return (
    <span className={`display inline-flex items-baseline whitespace-nowrap font-medium ${ink} ${className}`} aria-label="Blush Hour">
      <span aria-hidden="true">Blush&nbsp;H</span>
      <ClockFace className="mx-[0.02em] inline-block h-[0.86em] w-[0.8em] translate-y-[0.1em] self-baseline" />
      <span aria-hidden="true">ur</span>
    </span>
  );
}
