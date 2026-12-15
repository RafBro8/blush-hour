import { useId } from "react";

type Props = {
  label: string;
  /** Shown under the field, read out with it, and marks it invalid. */
  error?: string;
  /** Another message this field should be read with, such as "phone or email". */
  describedBy?: string;
  tone?: "white" | "ivory";
  className?: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

/** A labelled input whose error sits right under it, in the page's language. */
export function FormField({ label, error, describedBy, tone = "white", className = "", ...props }: Props) {
  const errorId = useId();
  const described = [error ? errorId : null, describedBy].filter(Boolean).join(" ") || undefined;
  // Also invalid when a message elsewhere is about this field (phone or email, neither given).
  const invalid = Boolean(error || props["aria-invalid"]);
  return (
    <label className={className}>
      <span className="text-sm font-semibold text-ink">{label}</span>
      <input
        {...props}
        aria-invalid={invalid || undefined}
        aria-describedby={described}
        className={`mt-2 block min-h-12 w-full rounded-2xl border-0 px-4 text-ink ring-1 focus:ring-2 focus:ring-berry ${
          tone === "ivory" ? "bg-ivory" : "bg-white"
        } ${invalid ? "ring-berry" : "ring-gold/40"}`}
      />
      {error ? (
        <span id={errorId} className="mt-1.5 block text-sm font-medium text-berry">
          {error}
        </span>
      ) : null}
    </label>
  );
}

/** Takes a field's error away as soon as the visitor changes that field. */
export function clearError<T extends Record<string, string | undefined>>(errors: T, field: string): T {
  if (!errors[field] && !(errors.either && (field === "phone" || field === "email"))) return errors;
  const next = { ...errors };
  delete next[field];
  if (field === "phone" || field === "email") delete next.either;
  return next;
}
