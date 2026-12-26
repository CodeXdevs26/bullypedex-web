import type { Metadata } from "next";
import { AccessEnded } from "@/components/account/access-panels";
import { AccountGate } from "@/components/account/account-shell";

export const metadata: Metadata = { title: "Full Access Ended" };

/** /account/access/ended — "Your Full Access Has Ended" (website PDF p.341). */
export default function Page() {
  return (
    <AccountGate>
      <AccessEnded />
    </AccountGate>
  );
}
