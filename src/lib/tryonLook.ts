"use client";

import { useSyncExternalStore } from "react";
import { blushShades, lipShades } from "@/data/tryon";
import type { Locale } from "@/lib/i18n";

/**
 * The colours a visitor chose in the live try-on, kept for their booking.
 *
 * Shade names only, never a photo. Like the Look board it stays in this
 * browser (localStorage), every access is guarded, and names that no longer
 * exist are dropped rather than shown.
 */
export type TryOnLook = { lip: string | null; blush: string | null };

const KEY = "bh-tryon-look";
const listeners = new Set<() => void>();
let cache: TryOnLook | null | undefined;

function clean(value: unknown): TryOnLook | null {
  if (!value || typeof value !== "object") return null;
  const v = value as Record<string, unknown>;
  const lip = lipShades.find((s) => s.name === v.lip)?.name ?? null;
  const blush = blushShades.find((s) => s.name === v.blush)?.name ?? null;
  return lip || blush ? { lip, blush } : null;
}

function read(): TryOnLook | null {
  if (cache !== undefined) return cache;
  try {
    cache = clean(JSON.parse(window.localStorage.getItem(KEY) ?? "null"));
  } catch {
    cache = null;
  }
  return cache;
}

function write(next: TryOnLook | null) {
  cache = next && (next.lip || next.blush) ? next : null;
  try {
    if (cache) window.localStorage.setItem(KEY, JSON.stringify(cache));
    else window.localStorage.removeItem(KEY);
  } catch {
    // Storage unavailable: the look still travels for this visit.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = undefined;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useTryOnLook() {
  const look = useSyncExternalStore(subscribe, read, () => null);
  return { look, save: write, clear: () => write(null) };
}

/** "Berry lips and Rose blush"; "szminka Jagoda i róż Peonia". For forms and messages. */
export function describeLook(look: TryOnLook, locale: Locale = "en") {
  if (locale === "pl") {
    const lip = lipShades.find((s) => s.name === look.lip)?.pl;
    const blush = blushShades.find((s) => s.name === look.blush)?.pl;
    return [lip && `szminka ${lip}`, blush && `róż ${blush}`].filter(Boolean).join(" i ");
  }
  return [look.lip && `${look.lip} lips`, look.blush && `${look.blush} blush`].filter(Boolean).join(" and ");
}

export const lipHex = (name: string | null) => lipShades.find((s) => s.name === name)?.hex;
export const blushHex = (name: string | null) => blushShades.find((s) => s.name === name)?.hex;
