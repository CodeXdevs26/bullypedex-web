import { Suspense } from "react";
import { UpgradeCheckout } from "@/components/database/upgrade";
import { FlowSkeleton } from "@/components/registry/require-auth";

/** /database/upgrade/checkout — Full Access payment (website PDF p.192). `?next=restored` ends on p.343. */
export default function Page() {
  return (
    <Suspense fallback={<FlowSkeleton />}>
      <UpgradeCheckout />
    </Suspense>
  );
}
