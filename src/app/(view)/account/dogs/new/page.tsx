import type { Metadata } from "next";
import { AccountGate } from "@/components/account/account-shell";
import { AddDogForm } from "@/components/account/add-dog-form";

export const metadata: Metadata = { title: "Add Dog" };

export default function Page() {
  return (
    <AccountGate>
      <AddDogForm />
    </AccountGate>
  );
}
