import type { Metadata } from "next";
import { AccountGate } from "@/components/account/account-shell";
import { LegalDocs } from "@/components/account/legal-docs";

export const metadata: Metadata = { title: "Terms & Privacy" };

export default function Page() {
  return (
    <AccountGate>
      <LegalDocs />
    </AccountGate>
  );
}
