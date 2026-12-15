import type { PhotoName } from "@/components/Photo";
import type { L } from "@/lib/i18n";

export type LookCategory = "bridal" | "soft" | "full" | "hair";

export const categories: { id: LookCategory; label: L; hair?: boolean }[] = [
  { id: "bridal", label: { en: "Bridal", pl: "Ślubne" } },
  { id: "soft", label: { en: "Soft glam", pl: "Delikatny glam" } },
  { id: "full", label: { en: "Full glam", pl: "Mocny glam" } },
  { id: "hair", label: { en: "Hair", pl: "Fryzury" }, hair: true },
];

export type Look = {
  /** Stable id: saved on the visitor's Look board, so do not rename. */
  id: string;
  photo: PhotoName;
  title: L;
  category: LookCategory;
  alt: L;
  position?: string;
};

/**
 * DEMO GALLERY: stock photos standing in for a real studio's own work.
 * Hair looks disappear when the studio does not offer hair.
 */
export const gallery: Look[] = [
  {
    id: "lashes-last",
    photo: "bridal-lashes-smile",
    title: { en: "Lashes, last thing", pl: "Rzęsy na sam koniec" },
    category: "bridal",
    alt: {
      en: "A smiling bride having lashes brushed through before her wedding",
      pl: "Uśmiechnięta panna młoda podczas czesania rzęs przed ślubem",
    },
  },
  {
    id: "pink-winged",
    photo: "look-pink-soft",
    title: { en: "Pink, soft and winged", pl: "Róż, miękko i z kreską" },
    category: "soft",
    alt: {
      en: "Soft pink eyeshadow, winged liner and a glossy nude lip",
      pl: "Różowy cień do powiek, kreska i błyszczące usta w kolorze nude",
    },
  },
  {
    id: "smoke-berry",
    photo: "look-bold-berry",
    title: { en: "Smoke and berry", pl: "Dymne oko i jagodowe usta" },
    category: "full",
    alt: { en: "Smoky brown eyes with a deep berry lip", pl: "Przydymione brązowe oczy i głęboka jagodowa szminka" },
  },
  {
    id: "low-updo",
    photo: "hair-updo",
    title: { en: "The low updo", pl: "Niskie upięcie" },
    category: "hair",
    alt: {
      en: "A stylist pinning a crystal comb into a bride's low twisted updo",
      pl: "Stylistka wpina kryształowy grzebyk w niskie, skręcone upięcie panny młodej",
    },
    position: "50% 30%",
  },
  {
    id: "blush-layers",
    photo: "artist-blush",
    title: { en: "Blush, built in layers", pl: "Róż nakładany warstwami" },
    category: "bridal",
    alt: {
      en: "An artist sweeping pink blush onto a bride's cheek, a winged liner already in place",
      pl: "Makijażystka muska policzek panny młodej różem, kreska jest już gotowa",
    },
  },
  {
    id: "rose-gold",
    photo: "look-gold-hoops",
    title: { en: "Rose and gold", pl: "Róż i złoto" },
    category: "soft",
    alt: {
      en: "Glowing skin, defined brows and a soft rose lip with gold hoops",
      pl: "Promienna cera, podkreślone brwi, delikatna różana szminka i złote kolczyki",
    },
  },
  {
    id: "classic-red",
    photo: "look-red-classic",
    title: { en: "Classic red", pl: "Klasyczna czerwień" },
    category: "full",
    alt: { en: "A classic red lip with fluttery lashes", pl: "Klasyczna czerwona szminka i podkręcone rzęsy" },
  },
  {
    id: "lace-laughter",
    photo: "bride-lace-smile",
    title: { en: "Lace and laughter", pl: "Koronka i śmiech" },
    category: "bridal",
    alt: {
      en: "A bride laughing while her bridesmaids help her get ready",
      pl: "Roześmiana panna młoda, której druhny pomagają się przygotować",
    },
  },
  {
    id: "flower-vine",
    photo: "bridal-hair-accessory",
    title: { en: "Waves and a flower vine", pl: "Fale i kwiatowa ozdoba" },
    category: "hair",
    alt: { en: "Loose bridal waves with a delicate floral hair vine", pl: "Luźne ślubne fale z delikatną kwiatową ozdobą we włosach" },
  },
  {
    id: "cobalt-sweep",
    photo: "look-editorial-blue",
    title: { en: "Cobalt sweep", pl: "Kobaltowe oko" },
    category: "full",
    alt: { en: "A bold sweep of cobalt eyeshadow across deep brown skin", pl: "Odważne pociągnięcie kobaltowego cienia na ciemnej skórze" },
  },
  {
    id: "setting-spray",
    photo: "studio-chair",
    title: { en: "Set to last all night", pl: "Utrwalony na całą noc" },
    category: "bridal",
    alt: {
      en: "A bride with her eyes closed as an artist mists her makeup with setting spray",
      pl: "Panna młoda z zamkniętymi oczami, gdy makijażystka utrwala makijaż sprayem",
    },
    position: "50% 30%",
  },
  {
    id: "freckles-free",
    photo: "look-natural-glow",
    title: { en: "Freckles, left free", pl: "Piegi bez ukrywania" },
    category: "soft",
    alt: {
      en: "Freckled skin left fresh and natural with defined brows",
      pl: "Piegowata cera, świeża i naturalna, z podkreślonymi brwiami",
    },
  },
  {
    id: "red-evening",
    photo: "look-red-evening",
    title: { en: "Red for the evening", pl: "Czerwień na wieczór" },
    category: "full",
    alt: {
      en: "A woman with a classic red lip and winged liner, smiling at the camera",
      pl: "Kobieta z klasyczną czerwoną szminką i kreską, uśmiechnięta do aparatu",
    },
  },
  {
    id: "babys-breath",
    photo: "bridal-hair-flowers",
    title: { en: "Baby's breath braid", pl: "Warkocz z gipsówką" },
    category: "hair",
    alt: { en: "A loose braid woven with baby's breath flowers", pl: "Luźny warkocz przepleciony gipsówką" },
  },
  {
    id: "final-check",
    photo: "bridal-chair",
    title: { en: "The final check", pl: "Ostatnie poprawki" },
    category: "bridal",
    alt: {
      en: "A bride in a lace robe having her makeup finished by an artist",
      pl: "Panna młoda w koronkowym szlafroku podczas wykańczania makijażu",
    },
  },
  {
    id: "violet-sparkle",
    photo: "look-sparkle",
    title: { en: "Violet sparkle", pl: "Fioletowy błysk" },
    category: "full",
    alt: { en: "Shimmering violet eyeshadow and a fuchsia lip", pl: "Mieniący się fioletowy cień i fuksjowa szminka" },
  },
  {
    id: "roses-soft",
    photo: "bride-roses",
    title: { en: "Roses and soft skin", pl: "Róże i delikatna cera" },
    category: "bridal",
    alt: { en: "A bride holding a bouquet of roses", pl: "Panna młoda z bukietem róż" },
  },
];
