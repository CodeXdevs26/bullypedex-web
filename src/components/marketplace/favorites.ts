"use client";

/**
 * Favorite listings, kept in localStorage until the favorites API exists.
 * Shared by the browse cards, seller page and listing detail.
 */
import { useCallback, useSyncExternalStore } from "react";

const KEY = "bp_mkt_favorites";
const listeners = new Set<() => void>();
let cache: string[] | null = null;
const EMPTY: string[] = [];
/** Demo listings saved by default, so the dashboard Favourites page starts filled. */
const SEED = ["lst_blue_litter", "lst_bella_fr", "lst_king", "lst_coco"];

function read(): string[] {
  if (cache) return cache;
  try {
    const stored = window.localStorage.getItem(KEY);
    cache = stored ? (JSON.parse(stored) as string[]) : SEED;
  } catch {
    cache = [];
  }
  return cache;
}

function write(next: string[]) {
  cache = next;
  window.localStorage.setItem(KEY, JSON.stringify(next));
  for (const l of listeners) l();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function useFavorites() {
  const ids = useSyncExternalStore(subscribe, read, () => EMPTY);
  const toggle = useCallback((id: string) => {
    const cur = read();
    const on = !cur.includes(id);
    write(on ? [...cur, id] : cur.filter((x) => x !== id));
    return on;
  }, []);
  /** Put an id back at its old position (used by "Undo"). */
  const restore = useCallback((id: string, index: number) => {
    const cur = read();
    if (cur.includes(id)) return;
    const next = [...cur];
    next.splice(index, 0, id);
    write(next);
  }, []);
  return { ids, isFavorite: (id: string) => ids.includes(id), toggle, restore };
}
