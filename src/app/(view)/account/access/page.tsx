import type { Metadata } from "next";
import { Suspense } from "react";
import { AccessOverview } from "@/components/account/access-panels";
import { AccountGate } from "@/components/account/account-shell";

export const metadata: Metadata = { title: "Limited Access" };

/** /account/access — app access state (website PDF p.336, p.338–340). Demo: `?simulate=30|7|1|ended|free`. */
export default function Page() {
  return (
    <AccountGate>
      <Suspense fallback={null}>
        <AccessOverview />
      </Suspense>
    </AccountGate>
  );
}
