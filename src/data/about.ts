import { site } from "@/lib/site";

/**
 * DEMO TEAM: fictional artists. A real studio swaps in its own people and
 * portraits; until then each artist is shown with a monogram, not a stock face
 * pretending to be them.
 */
export type Artist = {
  name: string;
  initials: string;
  role: string;
  years: number;
  knownFor: string[];
  languages: string[];
  note: string;
  hair?: boolean;
};

export const artists: Artist[] = [
  {
    name: "Marta Kowalczyk",
    initials: "MK",
    role: "Founder and lead makeup artist",
    years: 12,
    knownFor: ["Long-wear bridal skin", "Soft glam", "Calm wedding mornings"],
    languages: ["English", "Polish"],
    note: "Started Blush Hour with one chair and a rule: every face leaves on time.",
  },
  {
    name: "Jasmine Ortiz",
    initials: "JO",
    role: "Makeup artist",
    years: 8,
    knownFor: ["Airbrush", "Full glam", "Deep skin tones"],
    languages: ["English", "Spanish"],
    note: "The one to ask for a red lip that survives dinner, toasts and the dance floor.",
  },
  {
    name: "Kasia Wiśniewska",
    initials: "KW",
    role: "Makeup artist and teacher",
    years: 6,
    knownFor: ["Lashes and brows", "Natural glam", "One-to-one lessons"],
    languages: ["English", "Polish"],
    note: "Teaches the lessons, and will happily tell you which products in your bag to keep.",
  },
  {
    name: "Olivia Brandt",
    initials: "OB",
    role: "Hair stylist",
    years: 10,
    knownFor: ["Low updos", "Soft waves", "Veils and accessories"],
    languages: ["English"],
    note: "Pins veils that stay put through a windy first look by the lake.",
    hair: true,
  },
];

export const story = [
  "Blush Hour began in 2014 as one chair by a sunny window in Orland Park. The name came from a bride who said the hour before her ceremony was the calmest of her whole day. That is the hour we work for.",
  "Today we are a small team of artists who mostly do weddings, plus proms, galas, headshots and lessons in between. We still plan every wedding morning to the minute, and we still finish before your photographer arrives.",
];

export const facts = [
  { value: "12", label: "years doing wedding mornings" },
  { value: "1,400+", label: "brides, mums and bridesmaids a year" },
  { value: String(site.rating.score), label: `average from ${site.rating.count} reviews` },
  { value: "2", label: "languages in the chair: English and Polish" },
];

export const studio = [
  { title: "Natural window light", body: "So the makeup you see in the mirror is the makeup you see in photos." },
  { title: "Parking at the door", body: "Free parking right outside, and a step-free entrance." },
  { title: "Room for your people", body: "A sofa, coffee and tea, and space for your mum or maid of honour to sit in." },
];
