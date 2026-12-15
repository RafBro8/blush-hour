import type { L } from "@/lib/i18n";
import { money, prices } from "./prices";

export type MenuItem = {
  name: L;
  detail: L;
  minutes?: number;
  /** A "from" price, or an add-on price shown as "+ $35". */
  price: number | { add: number };
  hair?: boolean;
  popular?: boolean;
};

export type MenuTab = { id: string; label: L; intro: L; items: MenuItem[] };

/** DEMO MENU. Prices come from prices.ts where the planner uses them too. */
export const menu: MenuTab[] = [
  {
    id: "bridal",
    label: { en: "Bridal", pl: "Ślub" },
    intro: {
      en: "On location on your wedding morning, or in the studio. Every bridal booking starts with a free call.",
      pl: "U Ciebie w poranek ślubu albo w studiu. Każda rezerwacja ślubna zaczyna się od bezpłatnej rozmowy.",
    },
    items: [
      {
        name: { en: "Bridal makeup", pl: "Makijaż ślubny" },
        detail: {
          en: "Long-wear makeup with lashes, a touch-up kit and a final check before photos.",
          pl: "Trwały makijaż z rzęsami, zestaw do poprawek i ostatnie sprawdzenie przed zdjęciami.",
        },
        minutes: 75,
        price: prices.bridalMakeup,
        popular: true,
      },
      {
        name: { en: "Bridal hair", pl: "Fryzura ślubna" },
        detail: {
          en: "Updo, half-up or soft waves, with veil and accessories placed.",
          pl: "Upięcie, półupięcie albo miękkie fale, z wpiętym welonem i dodatkami.",
        },
        minutes: 60,
        price: prices.bridalHair,
        hair: true,
      },
      {
        name: { en: "Bridal makeup trial", pl: "Makijaż próbny" },
        detail: {
          en: "In the studio, six to ten weeks before. Bring your dress colour and the looks you love.",
          pl: "W studiu, sześć do dziesięciu tygodni przed ślubem. Przynieś kolor sukni i ulubione inspiracje.",
        },
        minutes: 90,
        price: prices.trial,
      },
      {
        name: { en: "Bridal hair trial", pl: "Próbna fryzura ślubna" },
        detail: { en: "Try two styles with your accessories.", pl: "Dwie fryzury do wyboru, z Twoimi dodatkami." },
        minutes: 60,
        price: prices.hairTrial,
        hair: true,
      },
      {
        name: { en: "Bridesmaid and family makeup", pl: "Makijaż druhen i rodziny" },
        detail: { en: "Soft or full glam to match the party.", pl: "Soft albo full glam, dopasowany do stylu wesela." },
        minutes: 45,
        price: prices.partyMakeup,
      },
      {
        name: { en: "Bridesmaid and family hair", pl: "Fryzury druhen i rodziny" },
        detail: { en: "Styles that suit the dress and last the night.", pl: "Fryzury dopasowane do sukienki, które wytrzymają całą noc." },
        minutes: 45,
        price: prices.partyHair,
        hair: true,
      },
      {
        name: { en: "Flower girl mini glam", pl: "Mini glam dla dziewczynki z kwiatami" },
        detail: { en: "A sweep of shimmer and tinted lip balm.", pl: "Odrobina błysku i koloryzujący balsam do ust." },
        minutes: 15,
        price: prices.flowerGirlMakeup,
      },
      {
        name: { en: "Airbrush finish", pl: "Wykończenie aerografem" },
        detail: { en: "A weightless, photo-proof base.", pl: "Lekki podkład, który świetnie wychodzi na zdjęciach." },
        price: { add: prices.airbrush },
      },
      {
        name: { en: "Lashes for the party", pl: "Rzęsy dla druhen i rodziny" },
        detail: { en: "Natural strip lashes, per person.", pl: "Naturalne rzęsy na pasku, za osobę." },
        price: { add: prices.lashes },
      },
    ],
  },
  {
    id: "events",
    label: { en: "Events", pl: "Wydarzenia" },
    intro: {
      en: "Proms, galas, birthdays, christenings and date nights. In the studio or at your door.",
      pl: "Bale, gale, urodziny, chrzciny i randki. W studiu albo u Ciebie.",
    },
    items: [
      {
        name: { en: "Soft glam", pl: "Soft glam" },
        detail: {
          en: "Glowing skin, soft definition, your features but brighter.",
          pl: "Promienna skóra, delikatne podkreślenie, Twoje rysy, tylko jaśniejsze.",
        },
        minutes: 45,
        price: prices.softGlam,
        popular: true,
      },
      {
        name: { en: "Full glam", pl: "Full glam" },
        detail: {
          en: "Sculpted skin, a defined eye, lashes and a statement lip.",
          pl: "Wymodelowana twarz, wyraziste oko, rzęsy i mocne usta.",
        },
        minutes: 60,
        price: prices.fullGlam,
      },
      {
        name: { en: "Prom makeup", pl: "Makijaż na bal" },
        detail: { en: "Fresh and photo-ready, made to last all night.", pl: "Świeży, gotowy do zdjęć i trwały przez całą noc." },
        minutes: 45,
        price: 85,
      },
      {
        name: { en: "Event hair", pl: "Fryzura okolicznościowa" },
        detail: { en: "Waves, sleek or an updo.", pl: "Fale, gładkie uczesanie albo upięcie." },
        minutes: 45,
        price: 85,
        hair: true,
      },
      {
        name: { en: "Glam and hair together", pl: "Makijaż i fryzura razem" },
        detail: { en: "The full look from one chair.", pl: "Cała stylizacja z jednego fotela." },
        minutes: 100,
        price: 185,
        hair: true,
      },
    ],
  },
  {
    id: "studio",
    label: { en: "Studio", pl: "Studio" },
    intro: {
      en: "Quick visits for the everyday: a meeting, a photo, a night you did not plan for.",
      pl: "Szybkie wizyty na co dzień: spotkanie, zdjęcie albo nieplanowany wieczór.",
    },
    items: [
      {
        name: { en: "Express glow", pl: "Szybki blask" },
        detail: { en: "Skin, brows, mascara and a lip, in half an hour.", pl: "Skóra, brwi, tusz i usta w pół godziny." },
        minutes: 30,
        price: 60,
        popular: true,
      },
      {
        name: { en: "Headshot makeup", pl: "Makijaż do zdjęcia portretowego" },
        detail: {
          en: "Camera-ready and still you. Popular before LinkedIn photos.",
          pl: "Gotowy do zdjęć, a nadal Ty. Popularny przed zdjęciem na LinkedIn.",
        },
        minutes: 45,
        price: 95,
      },
      {
        name: { en: "Brow shape and tint", pl: "Regulacja i henna brwi" },
        detail: {
          en: "Mapped to your face, then tinted to frame it.",
          pl: "Kształt dopasowany do twarzy, a potem kolor, który ją ładnie oprawia.",
        },
        minutes: 30,
        price: 45,
      },
      {
        name: { en: "Lash application", pl: "Aplikacja rzęs" },
        detail: { en: "Strip or cluster lashes, applied for you.", pl: "Rzęsy na pasku albo kępki, nałożone przez nas." },
        minutes: 15,
        price: 25,
      },
    ],
  },
  {
    id: "lessons",
    label: { en: "Lessons", pl: "Lekcje" },
    intro: {
      en: "Learn what suits you, with your own makeup bag, so you can do it yourself in ten minutes.",
      pl: "Dowiedz się, co Ci pasuje, na własnych kosmetykach, żeby robić to samodzielnie w dziesięć minut.",
    },
    items: [
      {
        name: { en: "One-to-one lesson", pl: "Lekcja indywidualna" },
        detail: {
          en: "Your face, your products, your routine. We shop your bag before we buy anything.",
          pl: "Twoja twarz, Twoje kosmetyki, Twoja rutyna. Najpierw przeglądamy Twoją kosmetyczkę, dopiero potem cokolwiek kupujemy.",
        },
        minutes: 90,
        price: prices.lesson,
        popular: true,
      },
      {
        name: { en: "Bring a friend", pl: "Lekcja we dwoje" },
        detail: { en: "Two of you, one lesson, twice the fun.", pl: "Dwie osoby, jedna lekcja, podwójna frajda." },
        minutes: 120,
        price: 240,
      },
      {
        name: { en: "Bridal self-makeup coaching", pl: "Samodzielny makijaż ślubny: coaching" },
        detail: {
          en: "For brides doing their own makeup: a plan, a practice and a product list.",
          pl: "Dla panien młodych, które same robią sobie makijaż: plan, ćwiczenie i lista produktów.",
        },
        minutes: 120,
        price: 195,
      },
    ],
  },
];

export const onLocation: L<string[]> = {
  en: [
    `Travel from ${money(prices.travelFrom)}, depending on the town. Free in Orland Park.`,
    `Team arrivals before 7:00 am add ${money(prices.earlyStart)} per artist.`,
    "A retainer of 30% holds a wedding date. The rest is due on the day.",
  ],
  pl: [
    `Dojazd od ${money(prices.travelFrom, "pl")}, zależnie od miejscowości. W Orland Parku bezpłatnie.`,
    `Przyjazd zespołu przed 7:00 to dodatkowe ${money(prices.earlyStart, "pl")} za każdą osobę z zespołu.`,
    "Zaliczka 30% rezerwuje termin ślubu. Resztę płacisz w dniu ślubu.",
  ],
};

export const cleanKit: { title: L; body: L }[] = [
  {
    title: { en: "Fresh for every face", pl: "Świeże dla każdej twarzy" },
    body: {
      en: "Disposable wands for mascara, lips and liner. Nothing goes from one face to the next.",
      pl: "Jednorazowe aplikatory do tuszu, ust i eyelinera. Nic nie przechodzi z jednej twarzy na drugą.",
    },
  },
  {
    title: { en: "Brushes cleaned between clients", pl: "Pędzle myte po każdej osobie" },
    body: {
      en: "Every brush is washed and sanitised after every person, even on a wedding morning.",
      pl: "Każdy pędzel jest myty i dezynfekowany po każdej osobie, także w poranek ślubu.",
    },
  },
  {
    title: { en: "Nothing straight from the pot", pl: "Nic prosto ze słoiczka" },
    body: {
      en: "Creams and lipsticks are taken out onto a clean palette with a spatula, never touched directly.",
      pl: "Kremy i szminki nabieramy szpatułką na czystą paletę i nigdy nie dotykamy ich bezpośrednio.",
    },
  },
  {
    title: { en: "Sensitive skin welcome", pl: "Wrażliwa skóra mile widziana" },
    body: {
      en: "Hypoallergenic options in the kit, and a patch test at your trial if you would like one.",
      pl: "Mamy produkty hipoalergiczne, a na makijażu próbnym możemy zrobić test płatkowy, jeśli zechcesz.",
    },
  },
];

export const giftAmounts = [50, 100, 150, 250];
