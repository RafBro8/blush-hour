import type { PhotoName } from "@/components/Photo";
import { prices } from "./prices";

export const services: {
  title: string;
  body: string;
  from: number;
  photo: PhotoName;
  alt: string;
  position?: string;
  hair?: boolean;
}[] = [
  {
    title: "Wedding mornings",
    body: "Bridal makeup that lasts from the first look to the last dance, for you and everyone in your party.",
    from: prices.bridalMakeup,
    photo: "bridal-chair",
    alt: "A bride in a lace robe having her makeup finished by an artist",
    position: "50% 30%",
    hair: true,
  },
  {
    title: "Big nights",
    body: "Soft glam or full glam for proms, galas, birthdays and date nights, in the studio or at your door.",
    from: prices.softGlam,
    photo: "look-red-evening",
    alt: "A woman with a classic red lip and winged liner, smiling at the camera",
    position: "50% 25%",
  },
  {
    title: "Learn your look",
    body: "A one-to-one lesson with your own makeup bag. Leave knowing exactly what suits you, and how to do it in ten minutes.",
    from: prices.lesson,
    photo: "artist-brush-close",
    alt: "Close-up of a brush blending bronze eyeshadow on a closed eyelid",
  },
];

/** A sample morning for the planner preview; the planner itself builds these from real answers. */
export const sampleMorning = {
  readyBy: "2:00 pm",
  people: "Bride, mum and four bridesmaids",
  estimate: 1385,
  steps: [
    { time: "8:30", who: "Team arrives", what: "Set up by the best window light" },
    { time: "8:45", who: "Mum", what: "Makeup, then hair" },
    { time: "9:45", who: "Bridesmaids", what: "Two chairs at once, makeup and hair" },
    { time: "11:45", who: "Bride", what: "Hair and veil placement" },
    { time: "12:30", who: "Bride", what: "Makeup and lashes" },
    { time: "1:30", who: "Everyone", what: "Touch-ups and getting-ready photos" },
  ],
};

export const looks: { photo: PhotoName; label: string; alt: string; position?: string }[] = [
  { photo: "look-pink-soft", label: "Soft glam", alt: "Soft pink eyeshadow, winged liner and a glossy nude lip" },
  { photo: "bridal-lashes-smile", label: "Bridal", alt: "A smiling bride having lashes brushed through before her wedding" },
  { photo: "look-bold-berry", label: "Full glam", alt: "Smoky brown eyes with a deep berry lip" },
  { photo: "look-gold-hoops", label: "Glow", alt: "Glowing skin, defined brows and a soft rose lip with gold hoops" },
  { photo: "bride-lace-smile", label: "Bridal", alt: "A bride laughing while her bridesmaids help her get ready" },
  { photo: "look-editorial-blue", label: "Editorial", alt: "A bold sweep of cobalt eyeshadow across deep brown skin" },
  { photo: "look-red-classic", label: "Classic red", alt: "A classic red lip with fluttery lashes" },
  { photo: "bridal-hair-flowers", label: "Bridal hair", alt: "A loose braid woven with baby's breath flowers" },
  { photo: "look-sparkle", label: "Party", alt: "Shimmering violet eyeshadow and a fuchsia lip" },
  { photo: "look-natural-glow", label: "Natural", alt: "Freckled skin left fresh and natural with defined brows" },
];

export const steps = [
  {
    title: "Choose your moment",
    body: "Book a studio visit online in a minute, or plan your wedding morning and check your date.",
  },
  {
    title: "Find your look",
    body: "Save the looks you love, then try them at a relaxed consultation or a bridal trial.",
  },
  {
    title: "Glow, right on time",
    body: "We finish before your ready-by time, and leave a touch-up kit for the rest of the day.",
  },
];

/** Demo reviews, written for this fictional studio. */
export const reviews = [
  {
    quote: "I cried twice and my makeup did not move. Every bridesmaid was ready twenty minutes early.",
    name: "Natalia K.",
    detail: "Bride, New Lenox",
  },
  {
    quote: "Finally an artist who listens. Soft glam that still looked like me in every single photo.",
    name: "Danielle R.",
    detail: "Gala night, Tinley Park",
  },
  {
    quote: "Mama i ja, jedna po drugiej na tym samym fotelu. Przepiękny makijaż i bardzo spokojny poranek.",
    translation: "Mum and I, one after the other in the same chair. Beautiful makeup and a very calm morning.",
    name: "Agnieszka W.",
    detail: "Mother of the bride, Orland Park",
    lang: "pl",
  },
];
