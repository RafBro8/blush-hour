/**
 * The wedding-morning planner: turns "who is getting ready, with what, and
 * when must everyone be ready" into a chair-by-chair timeline and an
 * estimate. Pure functions, no React, so the maths can be tested on its own.
 */
import { earlyBefore, minutes, prices, travel } from "@/data/prices";
import { plPlural, type Locale } from "@/lib/i18n";

export type Service = "makeup" | "hair" | "both";

export type PlanInput = {
  /** Minutes after midnight, e.g. 840 for 2:00 pm. */
  readyBy: number;
  bride: { hair: boolean; airbrush: boolean };
  bridesmaids: { count: number; service: Service; lashes: boolean };
  family: { count: number; service: Service };
  flowerGirls: { count: number; service: Service };
  trial: boolean;
  town: string;
};

export type Group = "family" | "bridesmaids" | "flowerGirls" | "bride";

export type Slot = {
  /** Shown to the visitor, in the plan's language. */
  person: string;
  group: Group;
  short: string;
  kind: "makeup" | "hair";
  chair: string;
  lane: number;
  start: number;
  end: number;
  bride: boolean;
};

export type Line = { label: string; amount: number | null; note?: string };

export type Plan = {
  slots: Slot[];
  lanes: { label: string; short: string; kind: "makeup" | "hair" }[];
  arrive: number;
  touchUps: number;
  readyBy: number;
  team: { makeup: number; hair: number };
  lines: Line[];
  total: number;
  people: number;
};

export const defaultInput = (offersHair: boolean): PlanInput => ({
  readyBy: 14 * 60,
  bride: { hair: offersHair, airbrush: false },
  bridesmaids: { count: 4, service: offersHair ? "both" : "makeup", lashes: true },
  family: { count: 2, service: "makeup" },
  flowerGirls: { count: 0, service: offersHair ? "hair" : "makeup" },
  trial: true,
  town: "Orland Park",
});

const wants = (s: Service, kind: "makeup" | "hair") => s === "both" || s === kind;

type Person = { name: string; short: string; group: Group; bride: boolean; needs: { kind: "makeup" | "hair"; mins: number }[] };

function people(input: PlanInput, offersHair: boolean, locale: Locale): Person[] {
  const pl = locale === "pl";
  const list: Person[] = [];
  const add = (
    group: Group,
    count: number,
    name: (i: number) => string,
    short: (i: number) => string,
    service: Service,
    mk: number,
    hr: number,
  ) => {
    for (let i = 1; i <= count; i++) {
      const needs: Person["needs"] = [];
      if (offersHair && wants(service, "hair")) needs.push({ kind: "hair", mins: hr });
      if (wants(service, "makeup") || !offersHair) needs.push({ kind: "makeup", mins: mk });
      list.push({ name: name(i), short: short(i), group, bride: false, needs });
    }
  };
  const numbered = (count: number, label: string) => (i: number) => (count === 1 ? label : `${label} ${i}`);
  const family = input.family.count;
  add(
    "family",
    family,
    pl
      ? (i) => (family === 1 ? "Mama" : i === 1 ? "Mama panny młodej" : i === 2 ? "Mama pana młodego" : `Rodzina ${i}`)
      : (i) => (family === 1 ? "Mum" : i === 1 ? "Mum of the bride" : i === 2 ? "Mum of the groom" : `Family ${i}`),
    pl ? (i) => (i === 1 ? "Mama" : i === 2 ? "Mama 2" : `R${i}`) : (i) => (i === 1 ? "Mum" : i === 2 ? "Mum 2" : `F${i}`),
    input.family.service,
    minutes.partyMakeup,
    minutes.partyHair,
  );
  const bm = input.bridesmaids.count;
  const lash = input.bridesmaids.lashes ? minutes.lashes : 0;
  add(
    "bridesmaids",
    bm,
    numbered(bm, pl ? "Druhna" : "Bridesmaid"),
    numbered(bm, pl ? "D" : "BM"),
    input.bridesmaids.service,
    minutes.partyMakeup + lash,
    minutes.partyHair,
  );
  const fg = input.flowerGirls.count;
  add(
    "flowerGirls",
    fg,
    numbered(fg, pl ? "Dziewczynka z kwiatami" : "Flower girl"),
    numbered(fg, pl ? "Dz" : "FG"),
    input.flowerGirls.service,
    minutes.flowerGirlMakeup,
    minutes.flowerGirlHair,
  );
  // The bride sits last, so her makeup is the freshest in the room. Hair first, makeup last.
  const brideNeeds: Person["needs"] = [];
  if (offersHair && input.bride.hair) brideNeeds.push({ kind: "hair", mins: minutes.bridalHair });
  brideNeeds.push({ kind: "makeup", mins: minutes.bridalMakeup });
  const bride = pl ? "Panna młoda" : "Bride";
  list.push({ name: bride, short: bride, group: "bride", bride: true, needs: brideNeeds });
  return list;
}

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

const planWords = {
  en: {
    makeupChair: "Makeup chair",
    hairChair: "Hair chair",
    makeupLane: "Makeup",
    hairLane: "Hair",
    times: (count: number, what: string) => (count === 1 ? what : `${count} x ${what}`),
    bridal: "Bridal makeup, lashes included",
    airbrush: "Airbrush finish for the bride",
    bridalHair: "Bridal hair",
    groupMakeup: (count: number, g: "family" | "bridesmaid" | "flowerGirl") =>
      planWords.en.times(count, `${{ family: "family", bridesmaid: "bridesmaid", flowerGirl: "flower girl" }[g]} makeup`),
    groupHair: (count: number, g: "family" | "bridesmaid" | "flowerGirl") =>
      planWords.en.times(count, `${{ family: "family", bridesmaid: "bridesmaid", flowerGirl: "flower girl" }[g]} hair`),
    lashes: (count: number) => planWords.en.times(count, "bridesmaid lashes"),
    trial: "Bridal makeup trial in the studio",
    hairTrial: "Bridal hair trial",
    travel: "Travel",
    quoted: "quoted when you enquire",
    travelTo: (town: string) => `Travel to ${town}`,
    travelWithin: (town: string) => `Travel within ${town}`,
    free: "free",
    early: (members: number) => `Early start before 7:00 am, ${members === 1 ? "1 artist" : `${members} artists`}`,
  },
  pl: {
    makeupChair: "Fotel do makijażu",
    hairChair: "Fotel fryzjerski",
    makeupLane: "Makijaż",
    hairLane: "Fryzury",
    times: (count: number, what: string) => (count === 1 ? what : `${what} (${count})`),
    bridal: "Makijaż ślubny z rzęsami",
    airbrush: "Wykończenie aerografem dla panny młodej",
    bridalHair: "Fryzura ślubna",
    groupMakeup: (count: number, g: "family" | "bridesmaid" | "flowerGirl") => `Makijaż: ${plGroup(count, g)}`,
    groupHair: (count: number, g: "family" | "bridesmaid" | "flowerGirl") => `Fryzura: ${plGroup(count, g)}`,
    lashes: (count: number) => `Rzęsy: ${plGroup(count, "bridesmaid")}`,
    trial: "Makijaż próbny w studiu",
    hairTrial: "Próbna fryzura ślubna",
    travel: "Dojazd",
    quoted: "wycena przy zapytaniu",
    travelTo: (town: string) => `Dojazd: ${town}`,
    travelWithin: (town: string) => `Dojazd: ${town}`,
    free: "bezpłatnie",
    early: (members: number) => `Wczesny start przed 7:00, ${members} ${plPlural(members, "osoba", "osoby", "osób")} z zespołu`,
  },
};

/** "druhna", or "druhny (4)": the group named in the estimate, with the count when there is more than one. */
function plGroup(count: number, g: "family" | "bridesmaid" | "flowerGirl") {
  const one = { family: "rodzina", bridesmaid: "druhna", flowerGirl: "dziewczynka z kwiatami" }[g];
  const many = { family: "rodzina", bridesmaid: "druhny", flowerGirl: "dziewczynki z kwiatami" }[g];
  return count === 1 ? one : `${many} (${count})`;
}

export function buildPlan(input: PlanInput, offersHair: boolean, locale: Locale = "en"): Plan {
  const w = planWords[locale];
  const list = people(input, offersHair, locale);
  const sum = (kind: "makeup" | "hair") => list.flatMap((p) => p.needs).reduce((t, n) => t + (n.kind === kind ? n.mins : 0), 0);
  const makeupMins = sum("makeup");
  const hairMins = sum("hair");
  const team = {
    makeup: clamp(Math.ceil(makeupMins / minutes.perArtist), 1, 4),
    hair: hairMins ? clamp(Math.ceil(hairMins / minutes.perArtist), 1, 4) : 0,
  };

  // Forward pass from time 0: each person takes the free chair that finishes them soonest.
  const free = { makeup: Array(team.makeup).fill(0) as number[], hair: Array(team.hair).fill(0) as number[] };
  const raw: Omit<Slot, "lane" | "chair">[] = [];
  const laneOf = new Map<Omit<Slot, "lane" | "chair">, { kind: "makeup" | "hair"; index: number }>();

  for (const p of list) {
    // Try both orders when a person needs both, and keep the one that finishes first (hair first on a tie).
    const orders = p.needs.length === 2 && !p.bride ? [p.needs, [...p.needs].reverse()] : [p.needs];
    let best: { end: number; picks: { kind: "makeup" | "hair"; index: number; start: number; end: number }[] } | null = null;
    for (const order of orders) {
      const sim = { makeup: [...free.makeup], hair: [...free.hair] };
      let t = 0;
      const picks: { kind: "makeup" | "hair"; index: number; start: number; end: number }[] = [];
      for (const need of order) {
        const chairs = sim[need.kind];
        let index = 0;
        for (let i = 1; i < chairs.length; i++) if (chairs[i] < chairs[index]) index = i;
        const start = Math.max(t, chairs[index]);
        const end = start + need.mins;
        chairs[index] = end;
        t = end;
        picks.push({ kind: need.kind, index, start, end });
      }
      if (!best || t < best.end) best = { end: t, picks };
    }
    for (const pick of best!.picks) {
      free[pick.kind][pick.index] = pick.end;
      const slot = { person: p.name, short: p.short, group: p.group, kind: pick.kind, start: pick.start, end: pick.end, bride: p.bride };
      raw.push(slot);
      laneOf.set(slot, { kind: pick.kind, index: pick.index });
    }
  }

  // Shift the whole morning so the last chair finishes in time for touch-ups and photos.
  const lastEnd = Math.max(...raw.map((s) => s.end));
  const touchUps = input.readyBy - minutes.finish;
  const shift = touchUps - lastEnd;
  const lanes = [
    ...Array.from({ length: team.makeup }, (_, i) => ({
      label: team.makeup === 1 ? w.makeupChair : `${w.makeupChair} ${i + 1}`,
      short: team.makeup === 1 ? w.makeupLane : `${w.makeupLane} ${i + 1}`,
      kind: "makeup" as const,
    })),
    ...Array.from({ length: team.hair }, (_, i) => ({
      label: team.hair === 1 ? w.hairChair : `${w.hairChair} ${i + 1}`,
      short: team.hair === 1 ? w.hairLane : `${w.hairLane} ${i + 1}`,
      kind: "hair" as const,
    })),
  ];
  const slots: Slot[] = raw
    .map((s) => {
      const l = laneOf.get(s)!;
      const lane = l.kind === "makeup" ? l.index : team.makeup + l.index;
      return { ...s, start: s.start + shift, end: s.end + shift, lane, chair: lanes[lane].label };
    })
    .sort((a, b) => a.start - b.start || a.lane - b.lane);
  const arrive = Math.min(...slots.map((s) => s.start)) - minutes.setup;

  // The estimate, line by line.
  const lines: Line[] = [];
  lines.push({ label: w.bridal, amount: prices.bridalMakeup });
  if (input.bride.airbrush) lines.push({ label: w.airbrush, amount: prices.airbrush });
  if (offersHair && input.bride.hair) lines.push({ label: w.bridalHair, amount: prices.bridalHair });
  const group = (count: number, service: Service, g: "family" | "bridesmaid" | "flowerGirl", mk: number, hr: number) => {
    if (!count) return;
    if (wants(service, "makeup") || !offersHair) lines.push({ label: w.groupMakeup(count, g), amount: count * mk });
    if (offersHair && wants(service, "hair")) lines.push({ label: w.groupHair(count, g), amount: count * hr });
  };
  group(input.family.count, input.family.service, "family", prices.partyMakeup, prices.partyHair);
  group(input.bridesmaids.count, input.bridesmaids.service, "bridesmaid", prices.partyMakeup, prices.partyHair);
  if (input.bridesmaids.count && input.bridesmaids.lashes && (wants(input.bridesmaids.service, "makeup") || !offersHair)) {
    lines.push({ label: w.lashes(input.bridesmaids.count), amount: input.bridesmaids.count * prices.lashes });
  }
  group(input.flowerGirls.count, input.flowerGirls.service, "flowerGirl", prices.flowerGirlMakeup, prices.flowerGirlHair);
  if (input.trial) {
    lines.push({ label: w.trial, amount: prices.trial });
    if (offersHair && input.bride.hair) lines.push({ label: w.hairTrial, amount: prices.hairTrial });
  }
  const fee = travel.find((t) => t.town === input.town)?.fee;
  if (fee === null || fee === undefined) lines.push({ label: w.travel, amount: null, note: w.quoted });
  else if (fee > 0) lines.push({ label: w.travelTo(input.town), amount: fee });
  else lines.push({ label: w.travelWithin(input.town), amount: 0, note: w.free });
  const members = team.makeup + team.hair;
  if (arrive < earlyBefore) lines.push({ label: w.early(members), amount: members * prices.earlyStart });

  return {
    slots,
    lanes,
    arrive,
    touchUps,
    readyBy: input.readyBy,
    team,
    lines,
    total: lines.reduce((t, l) => t + (l.amount ?? 0), 0),
    people: list.length,
  };
}

/** 840 -> "2:00 pm" in English, "14:00" in Polish. */
export function clock(mins: number, locale: Locale = "en") {
  const m = ((mins % 1440) + 1440) % 1440;
  const h = Math.floor(m / 60);
  const mm = String(m % 60).padStart(2, "0");
  if (locale === "pl") return `${h}:${mm}`;
  return `${h % 12 === 0 ? 12 : h % 12}:${mm} ${h < 12 ? "am" : "pm"}`;
}

/** The plan as a short query string, so it can be shared. Only choices and counts: nothing personal. */
export function encodePlan(p: PlanInput) {
  const s = (v: Service) => v[0];
  return new URLSearchParams({
    r: String(p.readyBy),
    b: `${+p.bride.hair}${+p.bride.airbrush}`,
    bm: `${p.bridesmaids.count}${s(p.bridesmaids.service)}${+p.bridesmaids.lashes}`,
    f: `${p.family.count}${s(p.family.service)}`,
    g: `${p.flowerGirls.count}${s(p.flowerGirls.service)}`,
    t: `${+p.trial}`,
    v: p.town,
  }).toString();
}

export function decodePlan(query: string, fallback: PlanInput): PlanInput {
  try {
    const q = new URLSearchParams(query);
    if (!q.has("r")) return fallback;
    const svc = (c: string | undefined, d: Service): Service => (c === "m" ? "makeup" : c === "h" ? "hair" : c === "b" ? "both" : d);
    const count = (v: string | null, d: number) => {
      const n = parseInt(v ?? "", 10);
      return Number.isFinite(n) ? clamp(n, 0, 12) : d;
    };
    const bm = q.get("bm") ?? "";
    const f = q.get("f") ?? "";
    const g = q.get("g") ?? "";
    const b = q.get("b") ?? "";
    const r = parseInt(q.get("r") ?? "", 10);
    const town = q.get("v") ?? fallback.town;
    return {
      readyBy: Number.isFinite(r) ? clamp(Math.round(r / 15) * 15, 8 * 60, 20 * 60) : fallback.readyBy,
      bride: { hair: b[0] === "1", airbrush: b[1] === "1" },
      bridesmaids: {
        count: count(bm.slice(0, -2), fallback.bridesmaids.count),
        service: svc(bm.at(-2), fallback.bridesmaids.service),
        lashes: bm.at(-1) === "1",
      },
      family: { count: count(f.slice(0, -1), fallback.family.count), service: svc(f.at(-1), fallback.family.service) },
      flowerGirls: { count: count(g.slice(0, -1), fallback.flowerGirls.count), service: svc(g.at(-1), fallback.flowerGirls.service) },
      trial: q.get("t") !== "0",
      town: travel.some((t) => t.town === town) ? town : fallback.town,
    };
  } catch {
    return fallback;
  }
}

/** "Bride, 2 mums and 4 bridesmaids"; "Panna młoda, 2 mamy i 4 druhny". */
export function whoLine(input: PlanInput, locale: Locale = "en") {
  if (locale === "pl") {
    const parts = ["Panna młoda"];
    const add = (n: number, one: string, few: string, many: string) => n && parts.push(`${n} ${plPlural(n, one, few, many)}`);
    add(input.family.count, "mama", "mamy", "mam");
    add(input.bridesmaids.count, "druhna", "druhny", "druhen");
    add(input.flowerGirls.count, "dziewczynka z kwiatami", "dziewczynki z kwiatami", "dziewczynek z kwiatami");
    return parts.length === 1 ? parts[0] : `${parts.slice(0, -1).join(", ")} i ${parts.at(-1)}`;
  }
  const parts = ["Bride"];
  const add = (n: number, one: string, many: string) => n && parts.push(n === 1 ? `1 ${one}` : `${n} ${many}`);
  add(input.family.count, "mum", "mums");
  add(input.bridesmaids.count, "bridesmaid", "bridesmaids");
  add(input.flowerGirls.count, "flower girl", "flower girls");
  return parts.length === 1 ? "Bride" : `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}`;
}

/** The handful of moments that tell the story of the morning, for short previews. */
const momentWords = {
  en: {
    group: { family: "Mums", bridesmaids: "Bridesmaids", flowerGirls: "Flower girls" },
    arrive: ["Team arrives", "Set up by the best window light"],
    both: "Makeup and hair, side by side",
    hair: "Hair",
    makeup: "Makeup",
    bride: "Bride",
    brideHair: "Hair and veil",
    brideMakeup: "Makeup and lashes",
    end: ["Everyone", "Touch-ups and getting-ready photos"],
  },
  pl: {
    group: { family: "Mamy", bridesmaids: "Druhny", flowerGirls: "Dziewczynki z kwiatami" },
    arrive: ["Przyjazd zespołu", "Rozstawiamy się przy najlepszym świetle z okna"],
    both: "Makijaż i fryzura, równolegle",
    hair: "Fryzura",
    makeup: "Makijaż",
    bride: "Panna młoda",
    brideHair: "Fryzura i welon",
    brideMakeup: "Makijaż i rzęsy",
    end: ["Wszyscy", "Poprawki i zdjęcia z przygotowań"],
  },
};

export function keyMoments(plan: Plan, locale: Locale = "en") {
  const w = momentWords[locale];
  const first = (g: Group) => plan.slots.find((s) => s.group === g);
  const label: Record<Exclude<Group, "bride">, string> = w.group;
  const moments: { time: number; who: string; what: string }[] = [{ time: plan.arrive, who: w.arrive[0], what: w.arrive[1] }];
  for (const g of ["family", "bridesmaids", "flowerGirls"] as const) {
    const s = first(g);
    if (!s) continue;
    const kinds = new Set(plan.slots.filter((x) => x.group === g).map((x) => x.kind));
    const what = kinds.size === 2 ? w.both : kinds.has("hair") ? w.hair : w.makeup;
    moments.push({ time: s.start, who: label[g], what });
  }
  for (const s of plan.slots.filter((x) => x.bride))
    moments.push({ time: s.start, who: w.bride, what: s.kind === "hair" ? w.brideHair : w.brideMakeup });
  moments.push({ time: plan.touchUps, who: w.end[0], what: w.end[1] });
  return moments.sort((a, b) => a.time - b.time);
}
