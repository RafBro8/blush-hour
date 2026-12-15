import type { PhotoName } from "@/components/Photo";

/** DEMO SHADES. Six-digit hex only: the blush fades by adding an alpha pair. */
export const lipShades = [
  { name: "Nude rose", hex: "#a0705f" },
  { name: "Blush pink", hex: "#d9707e" },
  { name: "Coral", hex: "#d46a52" },
  { name: "Classic red", hex: "#b0142a" },
  { name: "Berry", hex: "#8e2f56" },
  { name: "Mauve", hex: "#93566a" },
  { name: "Plum", hex: "#4e1a35" },
];

export const blushShades = [
  { name: "Peach", hex: "#f39a80" },
  { name: "Rose", hex: "#e3788f" },
  { name: "Berry", hex: "#b23c6c" },
  { name: "Bronze", hex: "#c27a50" },
];

/** Faces to try shades on without a camera (stock photos, as on the rest of the demo). */
export const models: { photo: PhotoName; label: string }[] = [
  { photo: "look-natural-glow", label: "Model 1" },
  { photo: "look-gold-hoops", label: "Model 2" },
  { photo: "bridal-lashes-smile", label: "Model 3" },
];
