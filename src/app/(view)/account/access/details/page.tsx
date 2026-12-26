import type { Metadata } from "next";
import { AccessDetailsView } from "@/components/account/access-panels";
import { AccountGate } from "@/components/account/account-shell";

export const metadata: Metadata = { title: "Full Access" };

/** /account/access/details — Full Access details and reminder schedule (website PDF p.337). */
export default function Page() {
  return (
    <AccountGate>
      <AccessDetailsView />
    </AccountGate>
  );
}
