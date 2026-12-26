import type { Metadata } from "next";
import { AccountGate } from "@/components/account/account-shell";
import { ReceiptsSupport } from "@/components/account/receipts-support";

export const metadata: Metadata = { title: "Receipts and Support" };

export default function Page() {
  return (
    <AccountGate>
      <ReceiptsSupport />
    </AccountGate>
  );
}
