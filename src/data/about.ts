import { decimal, type L } from "@/lib/i18n";
import { site } from "@/lib/site";

/**
 * DEMO TEAM: fictional artists. A real studio swaps in its own people and
 * portraits; until then each artist is shown with a monogram, not a stock face
 * pretending to be them.
 */
export type Artist = {
  name: string;
  initials: string;
  role: L;
  years: number;
  knownFor: L<string[]>;
  /** English names; the page shows them in the visitor's language. */
  languages: ("English" | "Polish" | "Spanish")[];
  note: L;
  hair?: boolean;
};

export const languageNames: Record<Artist["languages"][number], L> = {
  English: { en: "English", pl: "Angielski" },
  Spanish: { en: "Spanish", pl: "Hiszpański" },
  Polish: { en: "Mówi po polsku", pl: "Mówi po polsku" },
};

export const artists: Artist[] = [
  {
    name: "Marta Kowalczyk",
    initials: "MK",
    role: { en: "Founder and lead makeup artist", pl: "Założycielka i główna makijażystka" },
    years: 12,
    knownFor: {
      en: ["Long-wear bridal skin", "Soft glam", "Calm wedding mornings"],
      pl: ["Trwała cera na cały dzień", "Delikatny glam", "Spokojne poranki ślubu"],
    },
    languages: ["English", "Polish"],
    note: {
      en: "Started Blush Hour with one chair and a rule: every face leaves on time.",
      pl: "Założyła Blush Hour z jednym fotelem i jedną zasadą: każdy wychodzi na czas.",
    },
  },
  {
    name: "Jasmine Ortiz",
    initials: "JO",
    role: { en: "Makeup artist", pl: "Makijażystka" },
    years: 8,
    knownFor: {
      en: ["Airbrush", "Full glam", "Deep skin tones"],
      pl: ["Aerograf", "Mocny glam", "Ciemne karnacje"],
    },
    languages: ["English", "Spanish"],
    note: {
      en: "The one to ask for a red lip that survives dinner, toasts and the dance floor.",
      pl: "To do niej po czerwone usta, które przetrwają kolację, toasty i parkiet.",
    },
  },
  {
    name: "Kasia Wiśniewska",
    initials: "KW",
    role: { en: "Makeup artist and teacher", pl: "Makijażystka i nauczycielka" },
    years: 6,
    knownFor: {
      en: ["Lashes and brows", "Natural glam", "One-to-one lessons"],
      pl: ["Rzęsy i brwi", "Naturalny glam", "Lekcje indywidualne"],
    },
    languages: ["English", "Polish"],
    note: {
      en: "Teaches the lessons, and will happily tell you which products in your bag to keep.",
      pl: "Prowadzi lekcje i chętnie podpowie, które kosmetyki z Twojej kosmetyczki warto zostawić.",
    },
  },
  {
    name: "Olivia Brandt",
    initials: "OB",
    role: { en: "Hair stylist", pl: "Stylistka fryzur" },
    years: 10,
    knownFor: {
      en: ["Low updos", "Soft waves", "Veils and accessories"],
      pl: ["Niskie upięcia", "Miękkie fale", "Welony i dodatki"],
    },
    languages: ["English"],
    note: {
      en: "Pins veils that stay put through a windy first look by the lake.",
      pl: "Jej welony trzymają się nawet na wietrze podczas zdjęć nad jeziorem.",
    },
    hair: true,
  },
];

export const story: L<string[]> = {
  en: [
    "Blush Hour began in 2014 as one chair by a sunny window in Orland Park. The name came from a bride who said the hour before her ceremony was the calmest of her whole day. That is the hour we work for.",
    "Today we are a small team of artists who mostly do weddings, plus proms, galas, headshots and lessons in between. We still plan every wedding morning to the minute, and we still finish before your photographer arrives.",
  ],
  pl: [
    "Blush Hour zaczęło się w 2014 roku od jednego fotela przy słonecznym oknie w Orland Parku. Nazwę podsunęła panna młoda, która powiedziała, że godzina przed ceremonią była najspokojniejszą chwilą całego jej dnia. Właśnie dla tej godziny pracujemy.",
    "Dziś jesteśmy małym zespołem, który zajmuje się głównie ślubami, a pomiędzy nimi balami, galami, zdjęciami biznesowymi i lekcjami makijażu. Nadal planujemy każdy poranek ślubu co do minuty i nadal kończymy, zanim przyjedzie fotograf.",
  ],
};

export const facts: { value: L; label: L }[] = [
  { value: { en: "12", pl: "12" }, label: { en: "years doing wedding mornings", pl: "lat przy porankach ślubnych" } },
  {
    value: { en: "1,400+", pl: "1400+" },
    label: { en: "brides, mums and bridesmaids a year", pl: "panien młodych, mam i druhen rocznie" },
  },
  {
    value: { en: String(site.rating.score), pl: decimal(site.rating.score, "pl") },
    label: { en: `average from ${site.rating.count} sample reviews`, pl: `średnia z ${site.rating.count} przykładowych opinii` },
  },
  { value: { en: "2", pl: "2" }, label: { en: "languages in the chair: English and Polish", pl: "języki na fotelu: angielski i polski" } },
];

export const studio: { title: L; body: L }[] = [
  {
    title: { en: "Natural window light", pl: "Naturalne światło z okna" },
    body: {
      en: "So the makeup you see in the mirror is the makeup you see in photos.",
      pl: "Dzięki temu makijaż w lustrze wygląda tak samo jak na zdjęciach.",
    },
  },
  {
    title: { en: "Parking at the door", pl: "Parking pod drzwiami" },
    body: {
      en: "Free parking right outside, and a step-free entrance.",
      pl: "Bezpłatny parking tuż przed wejściem i wejście bez schodów.",
    },
  },
  {
    title: { en: "Room for your people", pl: "Miejsce dla Twoich bliskich" },
    body: {
      en: "A sofa, coffee and tea, and space for your mum or maid of honour to sit in.",
      pl: "Sofa, kawa i herbata oraz miejsce, gdzie może usiąść mama albo świadkowa.",
    },
  },
];
