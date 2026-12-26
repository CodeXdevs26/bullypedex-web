"use client";

/**
 * Full-access flow (website PDF):
 *   p.191 choose a registration package → registry flow (registering a dog grants 12 months of Full Access)
 *   p.192 payment ($59.99 / year) → p.195 Full Access success → database unlocked
 *   `?next=restored` (restore after expiry, p.342) → p.343 Access Restored
 */
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  type AccessRecord,
  formatAccessDate,
  grantFullAccess,
} from "@/components/account/access-store";
import Package from "@/components/moon/package";
import {
  FlowShell,
  PrimaryWideButton,
  SuccessBadge,
} from "@/components/registry/flow-ui";
import { PaymentForm } from "@/components/registry/payment-form";
import { RequireAuth } from "@/components/registry/require-auth";
import { FULL_ACCESS } from "@/lib/mock/registry";
import { useSession } from "@/lib/session";
import { AccessDetails, FullAccessCard, ValidUntilCard } from "./access";

/** /database/upgrade — "Choose the Right Registration." (p.191). */
export function UpgradePage() {
  return (
    <main className="pt-16 md:pt-[118px]">
      <Package headingAs="h1" className="pb-20 lg:pb-[100px]" />
    </main>
  );
}

/** /database/upgrade/checkout — payment (p.192). */
export function UpgradeCheckout() {
  const router = useRouter();
  const restore = useSearchParams().get("next") === "restored";
  return (
    <RequireAuth message="Sign in to get Full Access to the Bully Pedex database.">
      <PaymentForm
        amount={FULL_ACCESS.price}
        backHref={restore ? "/account/access/restore" : "/database"}
        subtitle="Complete your payment to activate 12 months of Full Access."
        submitSuffix=""
        onPaid={() =>
          router.push(
            restore ? "/account/access/restored" : "/database/upgrade/success",
          )
        }
      />
    </RequireAuth>
  );
}

/** Activates a new 12-month Full Access period once, when the success screen mounts. */
function useGrantOnce() {
  const { user, update } = useSession();
  const done = useRef(false);
  const [rec, setRec] = useState<AccessRecord | null>(null);
  useEffect(() => {
    if (done.current || !user) return;
    done.current = true;
    setRec(grantFullAccess(update));
  }, [user, update]);
  return rec;
}

function SuccessContent() {
  const rec = useGrantOnce();
  const from = rec ? formatAccessDate(rec.from) : "";
  const through = rec ? formatAccessDate(rec.through) : "";
  return (
    <FlowShell className="flex flex-col items-center gap-6 md:pt-[126px]">
      <SuccessBadge />
      <div className="flex w-full max-w-[893px] flex-col gap-[18px]">
        <FullAccessCard size="lg" through={through} />
        <AccessDetails
          size="lg"
          rows={[
            ["Access Level", "Full Access"],
            ["Full Access From", from],
            ["Full Access Through", through],
          ]}
        />
      </div>
      <PrimaryWideButton asChild className="mt-4 max-w-[868px]">
        <Link href="/database">Continue</Link>
      </PrimaryWideButton>
    </FlowShell>
  );
}

/** /database/upgrade/success — Full Access active (p.195). */
export function UpgradeSuccess() {
  return (
    <RequireAuth message="Sign in to view your access.">
      <SuccessContent />
    </RequireAuth>
  );
}

function RestoredContent() {
  const rec = useGrantOnce();
  return (
    <FlowShell className="flex flex-col items-center gap-6 text-center md:pt-[118px]">
      <SuccessBadge />
      <div className="flex flex-col items-center gap-3">
        <h1 className="text-4xl leading-tight font-bold tracking-[-0.8px] text-ink md:text-[40px]">
          Access Restored!
        </h1>
        <p className="max-w-[230px] text-base leading-6 text-ink-muted">
          Your Bully Pedex Full access is active again.
        </p>
      </div>
      <ValidUntilCard date={rec ? formatAccessDate(rec.through) : ""} />
      <PrimaryWideButton asChild className="mt-1">
        <Link href="/account/personal">Back to Profile</Link>
      </PrimaryWideButton>
    </FlowShell>
  );
}

/** /account/access/restored — "Access Restored!" (p.343). */
export function AccessRestored() {
  return (
    <RequireAuth message="Sign in to view your access.">
      <RestoredContent />
    </RequireAuth>
  );
}
