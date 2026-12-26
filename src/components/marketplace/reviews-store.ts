"use client";

/**
 * Seller reviews written in this session, shown on top of the mock reviews.
 * In memory only (resets on reload) until the reviews API exists.
 */
import { useSyncExternalStore } from "react";
import type { SellerReview } from "@/lib/mock/marketplace";

const listeners = new Set<() => void>();
let added: SellerReview[] = [];
const EMPTY: SellerReview[] = [];

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function addSellerReview(review: Omit<SellerReview, "id">) {
  added = [{ ...review, id: `rev_new_${added.length + 1}` }, ...added];
  for (const l of listeners) l();
}

/** All reviews written in this session, newest first; filter by seller where used. */
export function useAddedReviews() {
  return useSyncExternalStore(
    subscribe,
    () => added,
    () => EMPTY,
  );
}
