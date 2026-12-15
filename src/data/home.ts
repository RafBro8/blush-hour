import type { PhotoName } from "@/components/Photo";
import type { L } from "@/lib/i18n";
import { prices } from "./prices";

export const services: {
  title: L;
  body: L;
  from: number;
  photo: PhotoName;
  alt: L;
  position?: string;
  hair?: boolean;
}[] = [
  {
    title: { en: "Wedding mornings", pl: "Poranek ślubu" },
    body: {
      en: "Bridal makeup that lasts from the first look to the last dance, for you and everyone in your party.",
      pl: "Makijaż ślubny, który wytrzyma od pierwszego spojrzenia do ostatniego tańca. Dla Ciebie i wszystkich, którzy szykują się z Tobą.",
    },
    from: prices.bridalMakeup,
    photo: "bridal-chair",
    alt: {
      en: "A bride in a lace robe having her makeup finished by an artist",
      pl: "Panna młoda w koronkowym szlafroku podczas wykańczania makijażu",
    },
    position: "50% 30%",
    hair: true,
  },
  {
    title: { en: "Big nights", pl: "Wielkie wyjścia" },
    body: {
      en: "Soft glam or full glam for proms, galas, birthdays and date nights, in the studio or at your door.",
      pl: "Soft glam albo full glam na bal, galę, urodziny czy randkę. W studiu albo u Ciebie.",
    },
    from: prices.softGlam,
    photo: "look-red-evening",
    alt: {
      en: "A woman with a classic red lip and winged liner, smiling at the camera",
      pl: "Uśmiechnięta kobieta z klasyczną czerwoną szminką i kreską na powiece",
    },
    position: "50% 25%",
  },
  {
    title: { en: "Learn your look", pl: "Lekcja makijażu" },
    body: {
      en: "A one-to-one lesson with your own makeup bag. Leave knowing exactly what suits you, and how to do it in ten minutes.",
      pl: "Lekcja jeden na jeden z Twoją własną kosmetyczką. Wyjdziesz, wiedząc dokładnie, co Ci pasuje i jak to zrobić w dziesięć minut.",
    },
    from: prices.lesson,
    photo: "artist-brush-close",
    alt: {
      en: "Close-up of a brush blending bronze eyeshadow on a closed eyelid",
      pl: "Zbliżenie pędzla rozcierającego brązowy cień na zamkniętej powiece",
    },
  },
];

export const looks: { photo: PhotoName; label: L; alt: L; position?: string; hair?: boolean }[] = [
  {
    photo: "look-pink-soft",
    label: { en: "Soft glam", pl: "Soft glam" },
    alt: { en: "Soft pink eyeshadow, winged liner and a glossy nude lip", pl: "Delikatny różowy cień, kreska i błyszczące nude usta" },
  },
  {
    photo: "bridal-lashes-smile",
    label: { en: "Bridal", pl: "Ślubny" },
    alt: {
      en: "A smiling bride having lashes brushed through before her wedding",
      pl: "Uśmiechnięta panna młoda, której rzęsy są czesane przed ślubem",
    },
  },
  {
    photo: "look-bold-berry",
    label: { en: "Full glam", pl: "Full glam" },
    alt: { en: "Smoky brown eyes with a deep berry lip", pl: "Przydymione brązowe oko i głęboka jagodowa szminka" },
  },
  {
    photo: "look-gold-hoops",
    label: { en: "Glow", pl: "Blask" },
    alt: {
      en: "Glowing skin, defined brows and a soft rose lip with gold hoops",
      pl: "Promienna skóra, wyraźne brwi, różane usta i złote koła w uszach",
    },
  },
  {
    photo: "bride-lace-smile",
    label: { en: "Bridal", pl: "Ślubny" },
    alt: {
      en: "A bride laughing while her bridesmaids help her get ready",
      pl: "Roześmiana panna młoda, której druhny pomagają się przygotować",
    },
  },
  {
    photo: "look-editorial-blue",
    label: { en: "Editorial", pl: "Sesyjny" },
    alt: { en: "A bold sweep of cobalt eyeshadow across deep brown skin", pl: "Odważny kobaltowy cień na ciemnej skórze" },
  },
  {
    photo: "look-red-classic",
    label: { en: "Classic red", pl: "Klasyczna czerwień" },
    alt: { en: "A classic red lip with fluttery lashes", pl: "Klasyczne czerwone usta i długie rzęsy" },
  },
  {
    photo: "bridal-hair-flowers",
    label: { en: "Bridal hair", pl: "Fryzura ślubna" },
    alt: { en: "A loose braid woven with baby's breath flowers", pl: "Luźny warkocz przeplatany drobnymi kwiatami gipsówki" },
    hair: true,
  },
  {
    photo: "look-sparkle",
    label: { en: "Party", pl: "Imprezowy" },
    alt: { en: "Shimmering violet eyeshadow and a fuchsia lip", pl: "Mieniący się fioletowy cień i fuksjowe usta" },
  },
  {
    photo: "look-natural-glow",
    label: { en: "Natural", pl: "Naturalny" },
    alt: { en: "Freckled skin left fresh and natural with defined brows", pl: "Piegowata, świeża i naturalna skóra z wyraźnymi brwiami" },
  },
];

export const steps: { title: L; body: L }[] = [
  {
    title: { en: "Choose your moment", pl: "Wybierz swój moment" },
    body: {
      en: "Book a studio visit online in a minute, or plan your wedding morning and check your date.",
      pl: "Zarezerwuj wizytę w studiu w minutę albo zaplanuj poranek ślubu i sprawdź, czy termin jest wolny.",
    },
  },
  {
    title: { en: "Find your look", pl: "Znajdź swój styl" },
    body: {
      en: "Save the looks you love, then try them at a relaxed consultation or a bridal trial.",
      pl: "Zapisz ulubione makijaże, a potem przymierz je na spokojnej konsultacji albo na makijażu próbnym.",
    },
  },
  {
    title: { en: "Glow, right on time", pl: "Blask, dokładnie na czas" },
    body: {
      en: "We finish before your ready-by time, and leave a touch-up kit for the rest of the day.",
      pl: "Kończymy przed umówioną godziną i zostawiamy zestaw do poprawek na resztę dnia.",
    },
  },
];

/**
 * Demo reviews, written for this fictional studio. Each is shown in the
 * language it was written in; `translation` is shown underneath on the other
 * language's site.
 */
export const reviews: { quote: string; lang: "en" | "pl"; translation: string; name: string; detail: L }[] = [
  {
    quote: "I cried twice and my makeup did not move. Every bridesmaid was ready twenty minutes early.",
    lang: "en",
    translation: "Płakałam dwa razy, a makijaż ani drgnął. Każda druhna była gotowa dwadzieścia minut przed czasem.",
    name: "Natalia K.",
    detail: { en: "Bride, New Lenox", pl: "Panna młoda, New Lenox" },
  },
  {
    quote: "Finally an artist who listens. Soft glam that still looked like me in every single photo.",
    lang: "en",
    translation: "Wreszcie wizażystka, która słucha. Soft glam, a na każdym zdjęciu nadal wyglądałam jak ja.",
    name: "Danielle R.",
    detail: { en: "Gala night, Tinley Park", pl: "Wieczór galowy, Tinley Park" },
  },
  {
    quote: "Córka i ja, jedna po drugiej na tym samym fotelu. Przepiękny makijaż i bardzo spokojny poranek przed ślubem.",
    lang: "pl",
    translation: "My daughter and I, one after the other in the same chair. Beautiful makeup and a very calm wedding morning.",
    name: "Agnieszka W.",
    detail: { en: "Mother of the bride, Orland Park", pl: "Mama panny młodej, Orland Park" },
  },
];
