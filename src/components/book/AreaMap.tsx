import { money, travel } from "@/data/prices";
import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

/**
 * Where we travel, drawn rather than embedded: no map service, no cookies, no
 * third-party requests, and it shows the one thing a bride wants to know,
 * the travel fee. Positions are real latitude and longitude, simply projected.
 */
const places: Record<string, { lat: number; lon: number; label: "left" | "right" | "above" | "below" }> = {
  "Orland Park": { lat: 41.63, lon: -87.854, label: "left" },
  "Orland Hills": { lat: 41.587, lon: -87.843, label: "left" },
  "Tinley Park": { lat: 41.573, lon: -87.785, label: "right" },
  "Palos Heights": { lat: 41.668, lon: -87.796, label: "right" },
  "Palos Hills": { lat: 41.697, lon: -87.817, label: "left" },
  Bridgeview: { lat: 41.75, lon: -87.804, label: "left" },
  Mokena: { lat: 41.526, lon: -87.889, label: "right" },
  "Hickory Creek": { lat: 41.519, lon: -87.93, label: "above" },
  "New Lenox": { lat: 41.512, lon: -87.966, label: "below" },
  Frankfort: { lat: 41.496, lon: -87.849, label: "below" },
  Lemont: { lat: 41.674, lon: -88.002, label: "right" },
};

const x = (lon: number) => 40 + (lon + 88.03) * 1087;
const y = (lat: number) => 40 + (41.77 - lat) * 1450;
const tone = (fee: number) => (fee === 0 ? "var(--color-berry)" : fee <= 50 ? "var(--color-blush-deep)" : "var(--color-gold)");
const words = {
  en: {
    none: "No travel fee",
    label: `Map of the towns we travel to around ${site.town}, with travel fees. The full list is next to the map.`,
    studio: (town: string) => `${town} studio`,
  },
  pl: {
    none: "Bez opłaty za dojazd",
    label: "Mapa miejscowości wokół Orland Parku, do których dojeżdżamy, z opłatami za dojazd. Pełna lista jest obok mapy.",
    studio: (town: string) => `${town} (studio)`,
  },
};

export function AreaMap({ locale }: { locale: Locale }) {
  const t = words[locale];
  const fee = (n: number) => (n === 0 ? t.none : money(n, locale));
  const towns = travel.filter((t) => t.fee !== null && places[t.town]);
  const chicago = travel.find((t) => t.town === "Chicago");
  const home = places[site.town] ?? places["Orland Park"];
  return (
    <figure>
      <svg viewBox="0 0 420 480" role="img" aria-label={t.label} className="h-auto w-full">
        <defs>
          <radialGradient id="area-glow">
            <stop offset="0" stopColor="var(--color-blush)" stopOpacity="0.9" />
            <stop offset="1" stopColor="var(--color-blush)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={x(home.lon)} cy={y(home.lat)} r="210" fill="url(#area-glow)" />
        <circle
          cx={x(home.lon)}
          cy={y(home.lat)}
          r="105"
          fill="none"
          stroke="var(--color-gold)"
          strokeOpacity="0.6"
          strokeDasharray="3 6"
        />
        <circle
          cx={x(home.lon)}
          cy={y(home.lat)}
          r="190"
          fill="none"
          stroke="var(--color-gold)"
          strokeOpacity="0.4"
          strokeDasharray="3 6"
        />

        {chicago?.fee ? (
          <g>
            <path d="M330 70 L392 16" stroke="var(--color-ink-soft)" strokeWidth="1.5" strokeDasharray="4 4" />
            <path d="M380 16 L392 16 L392 28" fill="none" stroke="var(--color-ink-soft)" strokeWidth="1.5" />
            <text x="388" y="48" textAnchor="end" className="fill-ink text-[13px] font-semibold">
              Chicago
            </text>
            <text x="388" y="63" textAnchor="end" className="fill-ink-soft text-[11px]">
              {fee(chicago.fee)}
            </text>
          </g>
        ) : null}

        {towns.map((v) => {
          const p = places[v.town];
          const cx = x(p.lon);
          const cy = y(p.lat);
          const isHome = v.town === site.town;
          const at = {
            left: { x: cx - 12, y: cy - 1, anchor: "end" },
            right: { x: cx + 12, y: cy - 1, anchor: "start" },
            above: { x: cx, y: cy - 24, anchor: "middle" },
            below: { x: cx, y: cy + 22, anchor: "middle" },
          }[p.label] as { x: number; y: number; anchor: "end" | "start" | "middle" };
          return (
            <g key={v.town}>
              {isHome ? <circle cx={cx} cy={cy} r="16" fill="var(--color-berry)" fillOpacity="0.18" /> : null}
              <circle cx={cx} cy={cy} r={isHome ? 8 : 6} fill={tone(v.fee!)} stroke="#fff" strokeWidth="2.5" />
              <text
                x={at.x}
                y={at.y}
                textAnchor={at.anchor}
                className={`fill-ink ${isHome ? "text-[15px] font-bold" : "text-[13px] font-semibold"}`}
              >
                {isHome ? t.studio(v.town) : v.town}
              </text>
              <text x={at.x} y={at.y + 14} textAnchor={at.anchor} className="fill-ink-soft text-[11px]">
                {fee(v.fee!)}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-ink-soft">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-berry" /> {t.none}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-blush-deep" /> {fee(50)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-gold" /> {fee(60)}
        </span>
      </figcaption>
    </figure>
  );
}
