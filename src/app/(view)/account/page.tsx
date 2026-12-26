import type { Metadata } from "next";
import { AccountGate } from "@/components/account/account-shell";
import { PersonalInfoForm } from "@/components/account/personal-info-form";

export const metadata: Metadata = { title: "My Account" };

/** /account — opens on Personal Information (website PDF p.325). */
export default function Page() {
  return (
    <AccountGate>
      <PersonalInfoForm />
    </AccountGate>
  );
}
