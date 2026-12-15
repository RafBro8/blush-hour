import type { PhotoName } from "@/components/Photo";

export type LookCategory = "bridal" | "soft" | "full" | "hair";

export const categories: { id: LookCategory; label: string; hair?: boolean }[] = [
  { id: "bridal", label: "Bridal" },
  { id: "soft", label: "Soft glam" },
  { id: "full", label: "Full glam" },
  { id: "hair", label: "Hair", hair: true },
];

export type Look = {
  /** Stable id: saved on the visitor's Look board, so do not rename. */
  id: string;
  photo: PhotoName;
  title: string;
  category: LookCategory;
  alt: string;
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
    title: "Lashes, last thing",
    category: "bridal",
    alt: "A smiling bride having lashes brushed through before her wedding",
  },
  {
    id: "pink-winged",
    photo: "look-pink-soft",
    title: "Pink, soft and winged",
    category: "soft",
    alt: "Soft pink eyeshadow, winged liner and a glossy nude lip",
  },
  {
    id: "smoke-berry",
    photo: "look-bold-berry",
    title: "Smoke and berry",
    category: "full",
    alt: "Smoky brown eyes with a deep berry lip",
  },
  {
    id: "low-updo",
    photo: "hair-updo",
    title: "The low updo",
    category: "hair",
    alt: "A stylist pinning a crystal comb into a bride's low twisted updo",
    position: "50% 30%",
  },
  {
    id: "blush-layers",
    photo: "artist-blush",
    title: "Blush, built in layers",
    category: "bridal",
    alt: "An artist sweeping pink blush onto a bride's cheek, a winged liner already in place",
  },
  {
    id: "rose-gold",
    photo: "look-gold-hoops",
    title: "Rose and gold",
    category: "soft",
    alt: "Glowing skin, defined brows and a soft rose lip with gold hoops",
  },
  { id: "classic-red", photo: "look-red-classic", title: "Classic red", category: "full", alt: "A classic red lip with fluttery lashes" },
  {
    id: "lace-laughter",
    photo: "bride-lace-smile",
    title: "Lace and laughter",
    category: "bridal",
    alt: "A bride laughing while her bridesmaids help her get ready",
  },
  {
    id: "flower-vine",
    photo: "bridal-hair-accessory",
    title: "Waves and a flower vine",
    category: "hair",
    alt: "Loose bridal waves with a delicate floral hair vine",
  },
  {
    id: "cobalt-sweep",
    photo: "look-editorial-blue",
    title: "Cobalt sweep",
    category: "full",
    alt: "A bold sweep of cobalt eyeshadow across deep brown skin",
  },
  {
    id: "setting-spray",
    photo: "studio-chair",
    title: "Set to last all night",
    category: "bridal",
    alt: "A bride with her eyes closed as an artist mists her makeup with setting spray",
    position: "50% 30%",
  },
  {
    id: "freckles-free",
    photo: "look-natural-glow",
    title: "Freckles, left free",
    category: "soft",
    alt: "Freckled skin left fresh and natural with defined brows",
  },
  {
    id: "red-evening",
    photo: "look-red-evening",
    title: "Red for the evening",
    category: "full",
    alt: "A woman with a classic red lip and winged liner, smiling at the camera",
  },
  {
    id: "babys-breath",
    photo: "bridal-hair-flowers",
    title: "Baby's breath braid",
    category: "hair",
    alt: "A loose braid woven with baby's breath flowers",
  },
  {
    id: "final-check",
    photo: "bridal-chair",
    title: "The final check",
    category: "bridal",
    alt: "A bride in a lace robe having her makeup finished by an artist",
  },
  {
    id: "violet-sparkle",
    photo: "look-sparkle",
    title: "Violet sparkle",
    category: "full",
    alt: "Shimmering violet eyeshadow and a fuchsia lip",
  },
  { id: "roses-soft", photo: "bride-roses", title: "Roses and soft skin", category: "bridal", alt: "A bride holding a bouquet of roses" },
];
