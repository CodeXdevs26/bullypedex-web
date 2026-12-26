"use client";

/**
 * Mock "app access" record (Full Access plan) kept in localStorage next to the mock session.
 * The session's `plan` says whether the database is unlocked; this record adds the dates,
 * the access source and whether a previous Full Access has ended (website PDF p.336–343).
 * Replace with the real subscription API during integration.
 */
import { useEffect, useState } from "react";
import { FULL_ACCESS } from "@/lib/mock/registry";
import { type SessionUser, useSession } from "@/lib/session";

export type AccessSource = "Dog Registration" | "Annual Purchase";

export type AccessRecord = {
  /** ISO dates */
  from: string;
  through: string;
  source: AccessSource;
  /** a previous Full Access period ran out (shows "Your Full Access Has Ended") */
  ended?: boolean;
};

export type AccessStatus = "free" | "active" | "expiring" | "ended";

const KEY = "bp_mock_access";
const DAY = 86_400_000;

const DEFAULT_RECORD: AccessRecord = {
  from: new Date(FULL_ACCESS.from).toISOString(),
  through: new Date(FULL_ACCESS.through).toISOString(),
  source: "Dog Registration",
};

export const formatAccessDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

function readRecord(): AccessRecord | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as AccessRecord) : null;
  } catch {
    return null;
  }
}

function writeRecord(rec: AccessRecord) {
  window.localStorage.setItem(KEY, JSON.stringify(rec));
  window.dispatchEvent(new Event("bp-access-change"));
}

/** Start a new 12-month Full Access period (after checkout or a restore purchase). */
export function grantFullAccess(
  update: (patch: Partial<SessionUser>) => void,
  source: AccessSource = "Annual Purchase",
): AccessRecord {
  const from = new Date();
  const through = new Date(from);
  through.setFullYear(from.getFullYear() + 1);
  const rec: AccessRecord = {
    from: from.toISOString(),
    through: through.toISOString(),
    source,
  };
  writeRecord(rec);
  update({ plan: "full" });
  return rec;
}

/**
 * Demo helper: `?simulate=30|14|7|1|ended|free` on /account/access moves the mock
 * plan into the expiring / ended states so every design state can be reviewed.
 */
export function simulateAccess(
  kind: string,
  update: (patch: Partial<SessionUser>) => void,
) {
  if (kind === "free") {
    window.localStorage.removeItem(KEY);
    window.dispatchEvent(new Event("bp-access-change"));
    update({ plan: "free" });
    return;
  }
  const now = Date.now();
  if (kind === "ended") {
    writeRecord({
      from: new Date(now - 366 * DAY).toISOString(),
      through: new Date(now - DAY).toISOString(),
      source: "Dog Registration",
      ended: true,
    });
    update({ plan: "free" });
    return;
  }
  const days = Number(kind);
  if (!Number.isFinite(days) || days <= 0) return;
  writeRecord({
    from: new Date(now + days * DAY - 365 * DAY).toISOString(),
    through: new Date(now + days * DAY - 1000).toISOString(),
    source: "Dog Registration",
  });
  update({ plan: "full" });
}

/** Current access state for the signed-in user. */
export function useAccess() {
  const { user, ready, update } = useSession();
  const [record, setRecord] = useState<AccessRecord | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const sync = () => {
      setRecord(readRecord());
      setLoaded(true);
    };
    sync();
    window.addEventListener("bp-access-change", sync);
    return () => window.removeEventListener("bp-access-change", sync);
  }, []);

  const full = user?.plan === "full";
  const rec = record ?? DEFAULT_RECORD;
  const daysLeft = Math.ceil(
    (new Date(rec.through).getTime() - Date.now()) / DAY,
  );

  let status: AccessStatus = "free";
  if (full)
    status = daysLeft <= 0 ? "ended" : daysLeft <= 30 ? "expiring" : "active";
  else if (record?.ended) status = "ended";

  // A full plan whose period has run out drops back to the free plan.
  useEffect(() => {
    if (!loaded || !full || daysLeft > 0) return;
    writeRecord({ ...rec, ended: true });
    update({ plan: "free" });
  }, [loaded, full, daysLeft, rec, update]);

  return {
    ready: ready && loaded,
    status,
    daysLeft: Math.max(daysLeft, 0),
    record: rec,
  };
}
