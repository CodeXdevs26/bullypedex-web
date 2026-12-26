import type { Metadata } from "next";
import { AccountGate } from "@/components/account/account-shell";
import { ProfileForm } from "@/components/account/profile-form";

export const metadata: Metadata = { title: "Edit Profile" };

export default function Page() {
  return (
    <AccountGate>
      <ProfileForm />
    </AccountGate>
  );
}
