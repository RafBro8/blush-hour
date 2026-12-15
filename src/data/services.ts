import { prices } from "./prices";

export type MenuItem = {
  name: string;
  detail: string;
  minutes?: number;
  /** A "from" price; a string for add-ons like "+ $35". */
  price: number | string;
  hair?: boolean;
  popular?: boolean;
};

export type MenuTab = { id: string; label: string; intro: string; items: MenuItem[] };

/** DEMO MENU. Prices come from prices.ts where the planner uses them too. */
export const menu: MenuTab[] = [
  {
    id: "bridal",
    label: "Bridal",
    intro: "On location on your wedding morning, or in the studio. Every bridal booking starts with a free call.",
    items: [
      {
        name: "Bridal makeup",
        detail: "Long-wear makeup with lashes, a touch-up kit and a final check before photos.",
        minutes: 75,
        price: prices.bridalMakeup,
        popular: true,
      },
      {
        name: "Bridal hair",
        detail: "Updo, half-up or soft waves, with veil and accessories placed.",
        minutes: 60,
        price: prices.bridalHair,
        hair: true,
      },
      {
        name: "Bridal makeup trial",
        detail: "In the studio, six to ten weeks before. Bring your dress colour and the looks you love.",
        minutes: 90,
        price: prices.trial,
      },
      { name: "Bridal hair trial", detail: "Try two styles with your accessories.", minutes: 60, price: prices.hairTrial, hair: true },
      { name: "Bridesmaid and family makeup", detail: "Soft or full glam to match the party.", minutes: 45, price: prices.partyMakeup },
      {
        name: "Bridesmaid and family hair",
        detail: "Styles that suit the dress and last the night.",
        minutes: 45,
        price: prices.partyHair,
        hair: true,
      },
      { name: "Flower girl mini glam", detail: "A sweep of shimmer and tinted lip balm.", minutes: 15, price: prices.flowerGirlMakeup },
      { name: "Airbrush finish", detail: "A weightless, photo-proof base.", price: `+ $${prices.airbrush}` },
      { name: "Lashes for the party", detail: "Natural strip lashes, per person.", price: `+ $${prices.lashes}` },
    ],
  },
  {
    id: "events",
    label: "Events",
    intro: "Proms, galas, birthdays, christenings and date nights. In the studio or at your door.",
    items: [
      {
        name: "Soft glam",
        detail: "Glowing skin, soft definition, your features but brighter.",
        minutes: 45,
        price: prices.softGlam,
        popular: true,
      },
      { name: "Full glam", detail: "Sculpted skin, a defined eye, lashes and a statement lip.", minutes: 60, price: prices.fullGlam },
      { name: "Prom makeup", detail: "Fresh and photo-ready, made to last all night.", minutes: 45, price: 85 },
      { name: "Event hair", detail: "Waves, sleek or an updo.", minutes: 45, price: 85, hair: true },
      { name: "Glam and hair together", detail: "The full look from one chair.", minutes: 100, price: 185, hair: true },
    ],
  },
  {
    id: "studio",
    label: "Studio",
    intro: "Quick visits for the everyday: a meeting, a photo, a night you did not plan for.",
    items: [
      { name: "Express glow", detail: "Skin, brows, mascara and a lip, in half an hour.", minutes: 30, price: 60, popular: true },
      { name: "Headshot makeup", detail: "Camera-ready and still you. Popular before LinkedIn photos.", minutes: 45, price: 95 },
      { name: "Brow shape and tint", detail: "Mapped to your face, then tinted to frame it.", minutes: 30, price: 45 },
      { name: "Lash application", detail: "Strip or cluster lashes, applied for you.", minutes: 15, price: 25 },
    ],
  },
  {
    id: "lessons",
    label: "Lessons",
    intro: "Learn what suits you, with your own makeup bag, so you can do it yourself in ten minutes.",
    items: [
      {
        name: "One-to-one lesson",
        detail: "Your face, your products, your routine. We shop your bag before we buy anything.",
        minutes: 90,
        price: prices.lesson,
        popular: true,
      },
      { name: "Bring a friend", detail: "Two of you, one lesson, twice the fun.", minutes: 120, price: 240 },
      {
        name: "Bridal self-makeup coaching",
        detail: "For brides doing their own makeup: a plan, a practice and a product list.",
        minutes: 120,
        price: 195,
      },
    ],
  },
];

export const onLocation = [
  `Travel from $${prices.travelFrom}, depending on the town. Free in Orland Park.`,
  `Team arrivals before 7:00 am add $${prices.earlyStart} per artist.`,
  "A retainer of 30% holds a wedding date. The rest is due on the day.",
];

export const cleanKit = [
  { title: "Fresh for every face", body: "Disposable wands for mascara, lips and liner. Nothing goes from one face to the next." },
  { title: "Brushes cleaned between clients", body: "Every brush is washed and sanitised after every person, even on a wedding morning." },
  {
    title: "Nothing straight from the pot",
    body: "Creams and lipsticks are taken out onto a clean palette with a spatula, never touched directly.",
  },
  { title: "Sensitive skin welcome", body: "Hypoallergenic options in the kit, and a patch test at your trial if you would like one." },
];

export const giftAmounts = [50, 100, 150, 250];
