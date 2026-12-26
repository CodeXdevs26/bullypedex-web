import type { Metadata } from "next";
import { AccessRestore } from "@/components/account/access-panels";
import { AccountGate } from "@/components/account/account-shell";

export const metadata: Metadata = { title: "Restore Full Access" };

/** /account/access/restore — restore Full Access purchase (website PDF p.342). */
export default function Page() {
  return (
    <AccountGate>
      <AccessRestore />
    </AccountGate>
  );
}
