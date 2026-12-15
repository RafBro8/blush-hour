import type { Metadata } from "next";
import { GalleryView, galleryMeta } from "@/components/gallery/GalleryView";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = { ...galleryMeta.en, alternates: alternates("/gallery", "en") };

export default function GalleryPage() {
  return <GalleryView locale="en" />;
}
