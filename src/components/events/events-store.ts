"use client";

/**
 * Local (browser-only) state for the events area: saved events and promotion
 * requests submitted from the request form. Backed by localStorage so it
 * survives navigation between /events, /events/saved and /events/my-promotions.
 * Swap for API calls during integration.
 */
import React from "react";
import { PROMOTION_REQUESTS, type PromotionRequest } from "@/lib/mock/events";

type EventsState = {
  saved: string[];
  requests: PromotionRequest[];
  /** Request filled in on /events/request, waiting for the payment step. */
  draft?: PromotionRequest | null;
  /** Example requests the member withdrew. */
  withdrawn?: string[];
  /** Id of the request committed by the last payment (read by the success page). */
  lastPaid?: string | null;
};

const KEY = "bp_events_state";
const EMPTY: EventsState = { saved: [], requests: [], draft: null };
const listeners = new Set<() => void>();
let cache: EventsState | null = null;

function read(): EventsState {
  if (cache) return cache;
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(KEY);
    cache = raw ? { ...EMPTY, ...(JSON.parse(raw) as EventsState) } : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(next: EventsState) {
  cache = next;
  window.localStorage.setItem(KEY, JSON.stringify(next));
  for (const l of listeners) l();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function useEventsState() {
  return React.useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function useSavedEvents() {
  const state = useEventsState();
  const toggle = React.useCallback((id: string) => {
    const current = read();
    const isSaved = current.saved.includes(id);
    write({
      ...current,
      saved: isSaved
        ? current.saved.filter((s) => s !== id)
        : [...current.saved, id],
    });
    return !isSaved;
  }, []);
  return {
    saved: state.saved,
    isSaved: (id: string) => state.saved.includes(id),
    toggle,
  };
}

/** Example requests + requests submitted in this browser (newest first). */
export function usePromotionRequests() {
  const state = useEventsState();
  const requests = React.useMemo(
    () => [
      ...state.requests,
      // An example request the member edited lives in state.requests; withdrawn ones are hidden.
      ...PROMOTION_REQUESTS.filter(
        (r) =>
          !state.requests.some((x) => x.id === r.id) &&
          !(state.withdrawn ?? []).includes(r.id),
      ),
    ],
    [state.requests, state.withdrawn],
  );
  const add = React.useCallback((req: PromotionRequest) => {
    const current = read();
    write({ ...current, requests: [req, ...current.requests] });
  }, []);
  /** Save an edited request (replaces the one with the same id). */
  const upsert = React.useCallback((req: PromotionRequest) => {
    const current = read();
    write({
      ...current,
      requests: [req, ...current.requests.filter((r) => r.id !== req.id)],
    });
  }, []);
  const withdraw = React.useCallback((id: string) => {
    const current = read();
    write({
      ...current,
      requests: current.requests.filter((r) => r.id !== id),
      withdrawn: [...(current.withdrawn ?? []), id],
    });
  }, []);
  return {
    requests,
    add,
    upsert,
    withdraw,
    find: (id: string) => requests.find((r) => r.id === id),
  };
}

/** Request form → payment hand-off: the form saves a draft, payment commits it. */
export function usePromotionDraft() {
  const state = useEventsState();
  const save = React.useCallback((req: PromotionRequest) => {
    write({ ...read(), draft: req });
  }, []);
  const commit = React.useCallback(() => {
    const current = read();
    if (!current.draft) return null;
    const req = current.draft;
    write({
      ...current,
      draft: null,
      lastPaid: req.id,
      requests: [req, ...current.requests],
    });
    return req;
  }, []);
  return {
    draft: state.draft ?? null,
    lastPaid: state.lastPaid ?? null,
    save,
    commit,
  };
}

const DESKTOP_QUERY = "(min-width: 1280px)";

function subscribeDesktop(cb: () => void) {
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/**
 * True at the 1440 desktop layout (≥1280px). The 1024/768 Figma frames use a
 * compact layout where the promotion account gate is a page instead of a modal.
 */
export function useIsDesktop() {
  return React.useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => true,
  );
}

/**
 * Becomes true once the browser is idle after hydration. Used to open modals that a
 * route shows on load (share, account gate): Radix aria-hides the rest of the page
 * while a modal is open, and doing that before every Suspense boundary (e.g. the
 * navbar) has hydrated causes a hydration attribute mismatch.
 */
export function useHydratedIdle() {
  const [idle, setIdle] = React.useState(false);
  React.useEffect(() => {
    const done = () => setIdle(true);
    if ("requestIdleCallback" in window) {
      const h = window.requestIdleCallback(done, { timeout: 600 });
      return () => window.cancelIdleCallback(h);
    }
    const t = setTimeout(done, 200);
    return () => clearTimeout(t);
  }, []);
  return idle;
}
