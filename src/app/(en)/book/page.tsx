import type { Metadata } from "next";
import { BookView, bookMeta } from "@/components/book/BookView";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = { ...bookMeta.en, alternates: alternates("/book", "en") };

export default function BookPage() {
  return <BookView locale="en" />;
}
