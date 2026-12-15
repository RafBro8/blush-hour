/**
 * Everything that changes when this site is sold to a real studio lives here:
 * the name, contact details, hours, prices and whether hair is offered.
 * The logo's clock "o" is drawn for the word "Hour"; a new name needs a new
 * logo, everything else follows from this file.
 */

export const site = {
  name: "Blush Hour",
  legalName: "Blush Hour Makeup Studio",
  /** The live address: canonical and language links are written in full from it. */
  url: "https://blush-hour.vercel.app",
  tagline: "Your glow, right on time.",
  description:
    "Makeup for wedding mornings, big nights and every day in between, with hair styling too. A makeup studio in Orland Park, Illinois, travelling across the south-west suburbs.",
  town: "Orland Park",
  state: "Illinois",
  // 555-01xx numbers are reserved for fiction, so this demo never rings a real person.
  phone: "(708) 555-0142",
  phoneHref: "tel:+17085550142",
  smsHref: "sms:+17085550142",
  serviceArea: ["Orland Park", "Tinley Park", "New Lenox", "Palos Heights", "Palos Hills", "Bridgeview", "Hickory Creek"],
  hours: [
    { days: "Tuesday to Friday", time: "10 am to 7 pm" },
    { days: "Saturday", time: "7 am to 4 pm, weddings first" },
    { days: "Sunday", time: "Weddings and events by appointment" },
    { days: "Monday", time: "Closed" },
  ],
  rating: { score: 4.9, count: 212 },
  languages: ["English", "Polish"],
  // Set to false for a makeup-only studio: hair disappears from every page,
  // the services menu and the wedding-morning planner.
  offersHair: true,
  credit: { label: "Designed & Built by Good Looking Digital", href: "https://goodlookingdigital.com" },
  /** The Polish site's versions of the words above. Town names are declined by hand in the copy (w Orland Parku). */
  pl: {
    description:
      "Makijaż na poranek ślubu, wielkie wyjścia i na co dzień, a do tego fryzury. Studio makijażu w Orland Parku w stanie Illinois, z dojazdem na południowo-zachodnie przedmieścia Chicago.",
    state: "Illinois",
    hours: [
      { days: "Od wtorku do piątku", time: "od 10:00 do 19:00" },
      { days: "Sobota", time: "od 7:00 do 16:00, najpierw śluby" },
      { days: "Niedziela", time: "Śluby i wydarzenia po umówieniu" },
      { days: "Poniedziałek", time: "Nieczynne" },
    ],
    credit: "Projekt i realizacja: Good Looking Digital",
  },
} as const;

/** The menu. Only pages that exist are listed; links pass through localize() for the Polish site. */
export const nav = [
  { label: { en: "Services", pl: "Usługi" }, href: "/services" },
  { label: { en: "Wedding mornings", pl: "Śluby" }, href: "/bridal" },
  { label: { en: "Gallery", pl: "Galeria" }, href: "/gallery" },
  { label: { en: "Try on", pl: "Przymierz" }, href: "/try-on" },
  { label: { en: "About", pl: "O nas" }, href: "/about" },
  { label: { en: "Visit", pl: "Kontakt" }, href: "/book#visit" },
] as const;

/** Where "Book" goes. */
export const bookHref = "/book";
/** The wedding-morning planner. */
export const plannerHref = "/bridal#planner";
