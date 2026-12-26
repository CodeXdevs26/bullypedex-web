"use client";

/**
 * Dogs added from /account/dogs/new, kept in localStorage until the dogs API exists.
 */
import { useCallback, useSyncExternalStore } from "react";

export type MyDog = {
  id: string;
  name: string;
  breed: string;
  gender: string;
  color: string;
  kennel: string;
  birthDate: string;
  /** data URL of the uploaded photo */
  image: string;
  addedAt: string;
};

const KEY = "bp_my_dogs";
const listeners = new Set<() => void>();
let cache: MyDog[] | null = null;
const EMPTY: MyDog[] = [];

function read(): MyDog[] {
  if (cache) return cache;
  try {
    cache = JSON.parse(window.localStorage.getItem(KEY) ?? "[]") as MyDog[];
  } catch {
    cache = [];
  }
  return cache;
}

function write(next: MyDog[]) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // storage full (large photos): keep the list in memory for this visit
  }
  for (const l of listeners) l();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function useMyDogs() {
  const dogs = useSyncExternalStore(subscribe, read, () => EMPTY);
  const add = useCallback((dog: Omit<MyDog, "id" | "addedAt">) => {
    write([
      {
        ...dog,
        id: `dog_${Date.now().toString(36)}`,
        addedAt: new Date().toISOString(),
      },
      ...read(),
    ]);
  }, []);
  const remove = useCallback((id: string) => {
    write(read().filter((d) => d.id !== id));
  }, []);
  return { dogs, add, remove };
}
