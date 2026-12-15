import type { Metadata } from "next";
import { GalleryView, galleryMeta } from "@/components/gallery/GalleryView";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = { ...galleryMeta.pl, alternates: alternates("/gallery", "pl") };

export default function PolishGalleryPage() {
  return <GalleryView locale="pl" />;
}
