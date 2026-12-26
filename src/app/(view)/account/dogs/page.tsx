import type { Metadata } from "next";
import { AccountGate } from "@/components/account/account-shell";
import { MyDogs } from "@/components/account/my-dogs";

export const metadata: Metadata = { title: "My Dogs" };

export default function Page() {
  return (
    <AccountGate>
      <MyDogs />
    </AccountGate>
  );
}
