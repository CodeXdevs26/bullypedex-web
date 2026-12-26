import type { Metadata } from "next";
import { AccountGate } from "@/components/account/account-shell";
import { SecurityActions } from "@/components/account/security-actions";

export const metadata: Metadata = { title: "Sign Out and Delete Account" };

export default function Page() {
  return (
    <AccountGate>
      <SecurityActions />
    </AccountGate>
  );
}
