import type { Metadata } from "next";

import { NotificationsView } from "@/components/admin/registry/notifications";

export const metadata: Metadata = { title: "Notifications" };

export default function Page() {
  return <NotificationsView />;
}
