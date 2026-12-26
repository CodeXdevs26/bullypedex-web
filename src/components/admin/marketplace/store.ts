"use client";

import {
  type FeaturedRequest,
  type MessageThread,
  MP_FEATURED,
  MP_LISTINGS,
  MP_PLANS,
  MP_REPORTS,
  MP_THREADS,
  MP_USERS,
  type MpListing,
  type MpUser,
  type ViolationReport,
} from "@/lib/mock/admin-marketplace";

import { createMockStore } from "./kit";

/** Client-side mock state for the marketplace admin, so actions persist across pages in a session. */

const users = createMockStore<MpUser[]>(MP_USERS);
export const useMpUsers = users.useStore;
export const setUserStatus = (id: string, status: MpUser["status"]) =>
  users.set((l) => l.map((x) => (x.id === id ? { ...x, status } : x)));

const listings = createMockStore<MpListing[]>(MP_LISTINGS);
export const useMpListings = listings.useStore;
export const updateListing = (id: string, patch: Partial<MpListing>) =>
  listings.set((l) => l.map((x) => (x.id === id ? { ...x, ...patch } : x)));

const featured = createMockStore<FeaturedRequest[]>(MP_FEATURED);
export const useMpFeatured = featured.useStore;
export const updateFeatured = (id: string, patch: Partial<FeaturedRequest>) =>
  featured.set((l) => l.map((x) => (x.id === id ? { ...x, ...patch } : x)));
export const removeFeatured = (id: string) =>
  featured.set((l) => l.filter((x) => x.id !== id));
export const addFeatured = (listingId: string) => {
  const id = `ftr_${Date.now().toString(36)}`;
  const requested = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
  featured.set((l) => [{ id, listingId, requested, status: "Approved" }, ...l]);
  return id;
};

export type ModerationState = "open" | "dismissed" | "warned" | "blocked";
export type ThreadWithState = MessageThread & { moderation: ModerationState };

const threads = createMockStore<ThreadWithState[]>(
  MP_THREADS.map((t) => ({ ...t, moderation: "open" })),
);
export const useMpThreads = threads.useStore;
export const moderateThread = (id: string, moderation: ModerationState) =>
  threads.set((l) => l.map((x) => (x.id === id ? { ...x, moderation } : x)));

const reports = createMockStore<ViolationReport[]>(MP_REPORTS);
export const useMpReports = reports.useStore;
export const updateReport = (id: string, patch: Partial<ViolationReport>) =>
  reports.set((l) => l.map((x) => (x.id === id ? { ...x, ...patch } : x)));

const premiumPrice = createMockStore<number>(MP_PLANS.premium.price);
export const usePremiumPrice = premiumPrice.useStore;
export const setPremiumPrice = (p: number) => premiumPrice.set(() => p);
