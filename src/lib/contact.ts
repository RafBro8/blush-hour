import type { Locale } from "@/lib/i18n";

/**
 * The contact check behind the booking and "Check my date" forms: a phone
 * number or an email address, and whichever is given must be one a studio
 * could actually reply to. Loose on purpose. Any punctuation is fine in a
 * phone number, and an email only needs a name, an @ and a domain with a dot.
 */

/** A US number: 10 digits, or 11 starting with the country code 1. */
export function validPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length === 10 || (digits.length === 11 && digits.startsWith("1"));
}

export function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

export type ContactField = "name" | "date" | "phone" | "email";
export type ContactErrors = Partial<Record<ContactField | "either", string>>;

const words = {
  en: {
    phone: "Please check the phone number: 10 digits, for example (708) 555-0100.",
    email: "Please check the email address, for example name@example.com.",
  },
  pl: {
    phone: "Sprawdź numer telefonu: 10 cyfr, na przykład (708) 555-0100.",
    email: "Sprawdź adres e-mail, na przykład imie@example.com.",
  },
};

/**
 * Errors for the phone and email fields. `either` is the message for neither
 * being given, worded by each form. A number or address that was typed but
 * cannot be right is always flagged, even when the other one is fine, because
 * the visitor meant it to be used.
 */
export function contactErrors(phone: string, email: string, either: string, locale: Locale): ContactErrors {
  const t = words[locale];
  if (!phone && !email) return { either };
  const errors: ContactErrors = {};
  if (phone && !validPhone(phone)) errors.phone = t.phone;
  if (email && !validEmail(email)) errors.email = t.email;
  return errors;
}

/** Moves the cursor to the first field with a problem, in form order. */
export function focusFirstError(form: HTMLFormElement, errors: ContactErrors) {
  const order: (ContactField | "either")[] = ["date", "name", "either", "phone", "email"];
  const first = order.find((k) => errors[k]);
  if (!first) return;
  const name = first === "either" ? "phone" : first;
  (form.elements.namedItem(name) as HTMLInputElement | null)?.focus();
}
