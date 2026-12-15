"use client";

import { useSyncExternalStore } from "react";
import { gallery, type Look } from "@/data/gallery";
import { site } from "@/lib/site";

/**
 * The visitor's Look board: gallery looks they hearted.
 *
 * Kept in this browser only (localStorage): it is a convenience for one
 * visitor, not data anyone else needs. Storage can be blocked (private
 * windows, strict settings), so every access is guarded and the board simply
 * works for the current visit. The booking form and "Check my date" read it.
 */
const KEY = "bh-lookboard";
const EMPTY: string[] = [];
const listeners = new Set<() => void>();
let cache: string[] | null = null;

function read(): string[] {
  if (cache) return cache;
  try {
    const parsed = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(parsed) ? parsed.filter((s): s is string => typeof s === "string") : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(next: string[]) {
  cache = next;
  try {
    if (next.length) window.localStorage.setItem(KEY, JSON.stringify(next));
    else window.localStorage.removeItem(KEY);
  } catch {
    // Storage unavailable: the board still works for this visit.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useLookBoard() {
  const saved = useSyncExternalStore(subscribe, read, () => EMPTY);
  // Ids that no longer exist (a renamed look, hair switched off) are skipped, not shown broken.
  const looks = saved
    .map((id) => gallery.find((l) => l.id === id))
    .filter((l): l is Look => l !== undefined && (site.offersHair || l.category !== "hair"));
  return {
    looks,
    has: (id: string) => saved.includes(id),
    // Read the store, not this render's copy, so quick taps in a row never overwrite each other.
    toggle: (id: string) => {
      const now = read();
      write(now.includes(id) ? now.filter((s) => s !== id) : [...now, id]);
    },
    remove: (id: string) => write(read().filter((s) => s !== id)),
    clear: () => write([]),
  };
}
