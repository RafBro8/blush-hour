# Logo alternative: the ink-rim "o" (tried 15 December 2026, not used yet)

The owner kept the original logo (the gold compact clock as the "o") for now. This alternative
draws the "o" with an ink rim that matches the typeface (thick sides, thin top and bottom), sized
to the lowercase letters, with the blush mirror and berry hands at 10:10 inside, so the word reads
as "Hour" first. A hinge on the left edge was tried and dropped: at large sizes it read as "H-our".

To use it, replace `src/components/Logo.tsx` with:

```tsx
type Props = {
  className?: string;
  tone?: "light" | "dark";
};

/**
 * The Blush Hour wordmark: the "o" of "Hour" is a compact mirror drawn as a
 * clock at glam o'clock. Its rim is drawn in the same ink as the letters and
 * sized to the lowercase letters, so it reads as an "o" first and a mirror
 * second. Text stays real text, so screen readers read "Blush Hour".
 */
export function Logo({ className = "", tone = "light" }: Props) {
  const ink = tone === "dark" ? "text-ivory" : "text-ink";
  return (
    <span className={`display inline-flex items-baseline whitespace-nowrap font-medium ${ink} ${className}`} aria-label="Blush Hour">
      <span aria-hidden="true">Blush&nbsp;H</span>
      <CompactO className="mx-[0.03em] inline-block h-[0.56em] w-[0.56em] translate-y-[0.015em] self-baseline" />
      <span aria-hidden="true">ur</span>
    </span>
  );
}

/**
 * The letter "o" as a compact mirror: an ink rim the weight of the letter
 * strokes, a blush mirror inside with a sheen, and berry hands at 10:10.
 * (A hinge was tried on the left edge: at large sizes it read as "H-our".)
 */
function CompactO({ className }: { className?: string }) {
  return (
    <svg viewBox="8 0 100 100" className={className} aria-hidden="true">
      {/* mirror, then the rim: thick at the sides and thin at top and bottom, like the typeface's own "o" */}
      <ellipse cx="58" cy="50" rx="31" ry="38" fill="#f6cfca" />
      <path d="M36 34 A26 32 0 0 1 52 18.5" stroke="#fff" strokeOpacity="0.85" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <path
        fillRule="evenodd"
        fill="currentColor"
        d="M58 4a46 46 0 1 1 0 92a46 46 0 1 1 0-92ZM58 12a31 38 0 1 0 0 76a31 38 0 1 0 0-76Z"
      />
      {/* hands at 10:10 */}
      <line x1="58" y1="50" x2="58" y2="33" stroke="#8e2f56" strokeWidth="6.5" strokeLinecap="round" transform="rotate(-55 58 50)" />
      <line x1="58" y1="50" x2="58" y2="25" stroke="#8e2f56" strokeWidth="5" strokeLinecap="round" transform="rotate(60 58 50)" />
      <circle cx="58" cy="50" r="5.5" fill="#8e2f56" />
    </svg>
  );
}
```
