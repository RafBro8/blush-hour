import type { Metadata } from "next";
import { BookView, bookMeta } from "@/components/book/BookView";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = { ...bookMeta.pl, alternates: alternates("/book", "pl") };

export default function PolishBookPage() {
  return <BookView locale="pl" />;
}
