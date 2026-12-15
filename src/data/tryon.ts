import type { PhotoName } from "@/components/Photo";

/**
 * DEMO SHADES. Six-digit hex only: the blush fades by adding an alpha pair.
 * `name` is the English name and also the key saved for a booking; `pl` is
 * what the Polish site shows. Polish blush shades avoid "róż" (the word for
 * blush itself), so "róż Peonia" never reads as "blush Blush".
 */
export const lipShades = [
  { name: "Nude rose", pl: "Nude", hex: "#a0705f" },
  { name: "Blush pink", pl: "Pudrowy róż", hex: "#d9707e" },
  { name: "Coral", pl: "Koral", hex: "#d46a52" },
  { name: "Classic red", pl: "Klasyczna czerwień", hex: "#b0142a" },
  { name: "Berry", pl: "Jagoda", hex: "#8e2f56" },
  { name: "Mauve", pl: "Wrzos", hex: "#93566a" },
  { name: "Plum", pl: "Śliwka", hex: "#4e1a35" },
];

export const blushShades = [
  { name: "Peach", pl: "Brzoskwinia", hex: "#f39a80" },
  { name: "Rose", pl: "Peonia", hex: "#e3788f" },
  { name: "Berry", pl: "Jagoda", hex: "#b23c6c" },
  { name: "Bronze", pl: "Brąz", hex: "#c27a50" },
];

/** Faces to try shades on without a camera (stock photos, as on the rest of the demo). */
export const models: { photo: PhotoName; label: string }[] = [
  { photo: "look-natural-glow", label: "Model 1" },
  { photo: "look-gold-hoops", label: "Model 2" },
  { photo: "bridal-lashes-smile", label: "Model 3" },
];
