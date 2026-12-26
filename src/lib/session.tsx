"use client";

/**
 * Frontend-only mock session.
 *
 * There is no backend yet, so "signing in" just stores a flag in localStorage.
 * Replace `signIn` / `signOut` with real API calls during API integration;
 * every page reads auth state only through `useSession()`.
 */
import React from "react";

export type UserPlan = "free" | "full";
export type UserRole = "member" | "breeder" | "admin";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  plan: UserPlan;
  /** Breeder subscription chosen on /marketplace/plans (only meaningful for role "breeder"). */
  breederPlan?: "basic" | "premium";
  /** Profile details saved from the account pages. */
  phone?: string;
  location?: string;
  country?: string;
  city?: string;
  street?: string;
  cover?: string;
};

type SessionContextValue = {
  user: SessionUser | null;
  /** true once localStorage has been read (avoid flashing the signed-out UI) */
  ready: boolean;
  signIn: (overrides?: Partial<SessionUser>) => void;
  signOut: () => void;
  update: (patch: Partial<SessionUser>) => void;
};

const STORAGE_KEY = "bp_mock_session";

export const DEMO_MEMBER: SessionUser = {
  id: "usr_1001",
  name: "Royal Kennels",
  email: "royal.kennels@example.com",
  avatar: "/doggo-1.jpg",
  // A new account starts as a free member so the upgrade flows are reachable:
  // database full access sets plan → "full", breeder plans set role → "breeder".
  role: "member",
  plan: "free",
};

export const DEMO_ADMIN: SessionUser = {
  id: "adm_1",
  name: "Mitchell",
  email: "mitchell@bullypedex.com",
  avatar: "/doggo-2.jpg",
  role: "admin",
  plan: "full",
};

const SessionContext = React.createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<SessionUser | null>(null);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw) as SessionUser);
    } catch {
      // ignore corrupt storage
    }
    setReady(true);
  }, []);

  const persist = React.useCallback((next: SessionUser | null) => {
    setUser(next);
    if (next) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    else window.localStorage.removeItem(STORAGE_KEY);
  }, []);

  const value = React.useMemo<SessionContextValue>(
    () => ({
      user,
      ready,
      signIn: (overrides) => persist({ ...DEMO_MEMBER, ...overrides }),
      signOut: () => persist(null),
      update: (patch) => {
        if (user) persist({ ...user, ...patch });
      },
    }),
    [user, ready, persist],
  );

  return (
    <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
  );
}

const noopSubscribe = () => () => {};

export function useSession(): SessionContextValue {
  const ctx = React.useContext(SessionContext);
  if (!ctx) throw new Error("useSession must be used inside <SessionProvider>");
  // Report "signed out, not ready" while hydrating: components that hydrate late
  // (inside <Suspense>) would otherwise see the localStorage session already and
  // mismatch the server HTML.
  const hydrated = React.useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  return hydrated ? ctx : { ...ctx, user: null, ready: false };
}
