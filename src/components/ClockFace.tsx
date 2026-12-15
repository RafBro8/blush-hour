import { useId } from "react";

type Props = {
  className?: string;
  /** Hand positions; the default is 10:10, "glam o'clock", the smile of every watch advert. */
  hour?: number;
  minute?: number;
  /** Show all twelve marks (large sizes) instead of the four quarters. */
  detailed?: boolean;
  /** A thin gold second hand sweeps round once a minute, for large decorative uses. */
  spin?: boolean;
  title?: string;
};

/**
 * A round compact mirror drawn as a clock face: gold rim, pressed-blush
 * centre, a sheen across the mirror and a small hinge on top. It is the "o"
 * in the Blush Hour logo and the clock in the wedding-morning planner.
 */
export function ClockFace({ className, hour = 10, minute = 10, detailed = false, spin = false, title }: Props) {
  const id = useId().replace(/:/g, "");
  const minuteAngle = minute * 6;
  const hourAngle = (hour % 12) * 30 + minute * 0.5;
  const hand = "#8e2f56";
  const marks = detailed ? 12 : 4;

  return (
    <svg viewBox="0 0 100 108" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <defs>
        <radialGradient id={`powder-${id}`} cx="42%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#fdeeea" />
          <stop offset="55%" stopColor="#f6cfca" />
          <stop offset="100%" stopColor="#e9a7a1" />
        </radialGradient>
        <linearGradient id={`rim-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8cfae" />
          <stop offset="45%" stopColor="#c8a27a" />
          <stop offset="100%" stopColor="#9a7350" />
        </linearGradient>
      </defs>
      {/* hinge */}
      <rect x="42" y="0.5" width="16" height="9" rx="3" fill={`url(#rim-${id})`} />
      {/* rim and face */}
      <circle cx="50" cy="58" r="48" fill={`url(#rim-${id})`} />
      <circle cx="50" cy="58" r="42.5" fill={`url(#powder-${id})`} />
      {/* mirror sheen */}
      <path d="M22 44 A32 32 0 0 1 52 22" stroke="#fff" strokeOpacity="0.75" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      {/* hour marks */}
      {Array.from({ length: marks }, (_, i) => {
        const a = (i * 360) / marks;
        const quarter = a % 90 === 0;
        return (
          <line
            key={a}
            x1="50"
            y1={quarter ? 20.5 : 21.5}
            x2="50"
            y2={quarter ? 27 : 25}
            stroke="#8a6540"
            strokeWidth={quarter ? 2.6 : 1.5}
            strokeLinecap="round"
            transform={`rotate(${a} 50 58)`}
          />
        );
      })}
      {/* hands */}
      <line
        x1="50"
        y1="58"
        x2="50"
        y2="37"
        stroke={hand}
        strokeWidth="4.2"
        strokeLinecap="round"
        transform={`rotate(${hourAngle} 50 58)`}
      />
      <line
        x1="50"
        y1="58"
        x2="50"
        y2="28"
        stroke={hand}
        strokeWidth="3"
        strokeLinecap="round"
        transform={`rotate(${minuteAngle} 50 58)`}
      />
      {spin ? (
        <line
          x1="50"
          y1="64"
          x2="50"
          y2="24"
          stroke="#8a6540"
          strokeWidth="1.2"
          strokeLinecap="round"
          className="animate-tick"
          style={{ transformOrigin: "50px 58px" }}
        />
      ) : null}
      <circle cx="50" cy="58" r="4.2" fill="#c8a27a" />
      <circle cx="50" cy="58" r="1.8" fill={hand} />
    </svg>
  );
}
