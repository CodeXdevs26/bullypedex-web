"use client";

import { createMockStore } from "@/components/admin/marketplace/kit";
import { PROMOTIONS, type Promotion } from "@/lib/mock/admin-events";

/** Client-side promotion state so decisions made on a detail page show up in the lists. */
const store = createMockStore<Promotion[]>(PROMOTIONS);

export const usePromotions = store.useStore;

export function updatePromotion(id: string, patch: Partial<Promotion>) {
  store.set((list) => list.map((p) => (p.id === id ? { ...p, ...patch } : p)));
}

export function addPromotion(p: Promotion) {
  store.set((list) => [p, ...list]);
}

export function nextPromotionId() {
  return `promo_${100 + store.get().length + 1}_${Date.now().toString(36).slice(-4)}`;
}
