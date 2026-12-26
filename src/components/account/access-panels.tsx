"use client";

/** Account "Limited Access" pages (website PDF p.336–342). */
import { useRouter, useSearchParams } from "next/navigation";
import type React from "react";
import { useEffect, useRef } from "react";
import {
  AccessDetails,
  AccessOptions,
  ExpiringAccessCard,
  FullAccessCard,
  LimitAccessPanel,
  ReminderSchedule,
  RestoreAccessCard,
} from "@/components/database/access";
import { FlowShell } from "@/components/registry/flow-ui";
import { useSession } from "@/lib/session";
import { formatAccessDate, simulateAccess, useAccess } from "./access-store";

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="text-2xl leading-9 font-extrabold text-ink">{children}</h1>
  );
}

const Skeleton = () => (
  <div className="h-72 animate-pulse rounded-3xl bg-slate-50" aria-busy />
);

/** /account/access — free (Limit Access), active (p.336) or expiring (p.338–340). */
export function AccessOverview() {
  const router = useRouter();
  const simulate = useSearchParams().get("simulate");
  const { user, update } = useSession();
  const { ready, status, daysLeft, record } = useAccess();
  const simulated = useRef<string | null>(null);

  // Demo only: apply `?simulate=` once (update() changes identity whenever the session does).
  useEffect(() => {
    if (!simulate || !user || simulated.current === simulate) return;
    simulated.current = simulate;
    simulateAccess(simulate, update);
    router.replace("/account/access");
  }, [simulate, user, update, router]);

  useEffect(() => {
    if (ready && !simulate && status === "ended")
      router.replace("/account/access/ended");
  }, [ready, simulate, status, router]);

  if (!ready || simulate || status === "ended") return <Skeleton />;

  const through = formatAccessDate(record.through);

  if (status === "free") return <LimitAccessPanel />;

  if (status === "active")
    return (
      <div className="flex flex-col gap-6">
        <FullAccessCard through={through} href="/account/access/details" />
        <LimitAccessPanel />
      </div>
    );

  const centered = daysLeft < 14;
  return (
    <div className="flex flex-col gap-6">
      <Heading>Limit Access</Heading>
      <ExpiringAccessCard
        daysLeft={Math.max(daysLeft, 1)}
        variant={centered ? "center" : "left"}
      />
      <AccessDetails
        variant={centered ? "stacked" : "table"}
        rows={[
          ["Full Access Through", through],
          ["Access Source", record.source],
        ]}
      />
    </div>
  );
}

/** /account/access/details — Full Access details + reminder schedule (p.337). */
export function AccessDetailsView() {
  const router = useRouter();
  const { ready, status, record } = useAccess();
  const full = status === "active" || status === "expiring";

  useEffect(() => {
    if (ready && !full) router.replace("/account/access");
  }, [ready, full, router]);

  if (!ready || !full) return <Skeleton />;
  const through = formatAccessDate(record.through);
  return (
    <div className="flex flex-col gap-6">
      <Heading>Limit Access</Heading>
      <div className="flex flex-col gap-5">
        <FullAccessCard through={through} />
        <AccessDetails
          rows={[
            ["Access Level", "Full Access"],
            ["Full Access From", formatAccessDate(record.from)],
            ["Full Access Through", through],
          ]}
        />
        <ReminderSchedule />
      </div>
    </div>
  );
}

/** /account/access/ended — "Your Full Access Has Ended" (p.341, no account menu). */
export function AccessEnded() {
  const router = useRouter();
  const { ready, status } = useAccess();

  useEffect(() => {
    if (ready && status !== "ended") router.replace("/account/access");
  }, [ready, status, router]);

  return (
    <FlowShell className="md:pt-[136px]">
      {!ready || status !== "ended" ? <Skeleton /> : <AccessOptions />}
    </FlowShell>
  );
}

/** /account/access/restore — restore purchase (p.342). */
export function AccessRestore() {
  return <RestoreAccessCard />;
}
