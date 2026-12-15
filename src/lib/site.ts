/**
 * Everything that changes when this site is sold to a real studio lives here:
 * the name, contact details, hours, prices and whether hair is offered.
 * The logo's clock "o" is drawn for the word "Hour"; a new name needs a new
 * logo, everything else follows from this file.
 */

export const site = {
  name: "Blush Hour",
  legalName: "Blush Hour Makeup Studio",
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
} as const;

/**
 * The menu. Only pages that exist are listed; until a page is built its
 * entry points at the matching section of the home page.
 */
export const nav = [
  { label: "Services", href: "/#services" },
  { label: "Wedding mornings", href: "/#planner" },
  { label: "Looks", href: "/#looks" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Visit", href: "/#visit" },
] as const;

/** Where "Book" goes. Becomes /book when the booking page is built. */
export const bookHref = "/#visit";
/** Where the wedding planner lives. Built in stage 2. */
export const plannerHref = "/bridal#planner";
