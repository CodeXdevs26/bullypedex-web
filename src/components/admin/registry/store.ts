"use client";

/**
 * Tiny client-side stores for the registry admin mock data.
 *
 * Status changes made on a detail page (approve, suspend, resolve...) stay
 * visible on the list pages during the session. Swap these for API calls +
 * revalidation during API integration.
 */
import React from "react";

import {
  ADMIN_NOTIFICATIONS,
  ADMIN_USERS,
  type AdminNotification,
  type AdminRegistration,
  type AdminResource,
  type AdminUser,
  PEDIGREE_ENTRIES,
  type PedigreeEntry,
  REGISTRATIONS,
  RESOURCES,
  STAFF,
  type StaffMember,
  SUPPORT_MESSAGES,
  type SupportMessage,
} from "@/lib/mock/admin";

type Listener = () => void;

function createStore<T>(initial: T) {
  let state = initial;
  const listeners = new Set<Listener>();
  return {
    get: () => state,
    getInitial: () => initial,
    set(next: T | ((prev: T) => T)) {
      state =
        typeof next === "function" ? (next as (prev: T) => T)(state) : next;
      for (const l of listeners) l();
    },
    subscribe(l: Listener) {
      listeners.add(l);
      return () => {
        listeners.delete(l);
      };
    },
  };
}

type Store<T> = ReturnType<typeof createStore<T>>;

function useStore<T>(store: Store<T>) {
  return React.useSyncExternalStore(
    store.subscribe,
    store.get,
    store.getInitial,
  );
}

function updateById<T extends { id: string }>(
  store: Store<T[]>,
  id: string,
  patch: Partial<T>,
) {
  store.set((list) => list.map((x) => (x.id === id ? { ...x, ...patch } : x)));
}

const registrations = createStore<AdminRegistration[]>(REGISTRATIONS);
const users = createStore<AdminUser[]>(ADMIN_USERS);
const staff = createStore<StaffMember[]>(STAFF);
const resources = createStore<AdminResource[]>(RESOURCES);
const messages = createStore<SupportMessage[]>(SUPPORT_MESSAGES);
const pedigree = createStore<PedigreeEntry[]>(PEDIGREE_ENTRIES);
const notifications = createStore<AdminNotification[]>(ADMIN_NOTIFICATIONS);

export function useRegistrations() {
  const list = useStore(registrations);
  return {
    list,
    update: (id: string, patch: Partial<AdminRegistration>) =>
      updateById(registrations, id, patch),
    add: (r: AdminRegistration) => registrations.set((l) => [r, ...l]),
    remove: (id: string) =>
      registrations.set((l) => l.filter((x) => x.id !== id)),
  };
}

export function useAdminUsers() {
  const list = useStore(users);
  return {
    list,
    update: (id: string, patch: Partial<AdminUser>) =>
      updateById(users, id, patch),
  };
}

export function useStaff() {
  const list = useStore(staff);
  return {
    list,
    update: (id: string, patch: Partial<StaffMember>) =>
      updateById(staff, id, patch),
    add: (m: StaffMember) => staff.set((l) => [m, ...l]),
  };
}

export function useResources() {
  const list = useStore(resources);
  return {
    list,
    update: (id: string, patch: Partial<AdminResource>) =>
      updateById(resources, id, patch),
    add: (r: AdminResource) => resources.set((l) => [r, ...l]),
    remove: (id: string) => resources.set((l) => l.filter((x) => x.id !== id)),
  };
}

export function useSupportMessages() {
  const list = useStore(messages);
  return {
    list,
    update: (id: string, patch: Partial<SupportMessage>) =>
      updateById(messages, id, patch),
  };
}

export function useAdminNotifications() {
  const list = useStore(notifications);
  return {
    list,
    update: (id: string, patch: Partial<AdminNotification>) =>
      updateById(notifications, id, patch),
    markAll: (read: boolean) =>
      notifications.set((l) => l.map((n) => ({ ...n, read }))),
    remove: (id: string) =>
      notifications.set((l) => l.filter((x) => x.id !== id)),
  };
}

export function usePedigree() {
  const list = useStore(pedigree);
  return {
    list,
    update: (id: string, patch: Partial<PedigreeEntry>) =>
      updateById(pedigree, id, patch),
    add: (e: PedigreeEntry) => pedigree.set((l) => [e, ...l]),
  };
}
