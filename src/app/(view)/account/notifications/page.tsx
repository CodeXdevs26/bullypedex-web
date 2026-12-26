import type { Metadata } from "next";
import { AccountGate } from "@/components/account/account-shell";
import { NotificationsPanel } from "@/components/account/notifications-panel";

export const metadata: Metadata = { title: "Notifications" };

export default function Page() {
  return (
    <AccountGate>
      <NotificationsPanel />
    </AccountGate>
  );
}
