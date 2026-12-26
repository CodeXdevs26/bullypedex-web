import type { Metadata } from "next";

import { SubscriptionsBoard } from "@/components/admin/marketplace/subscriptions-board";

export const metadata: Metadata = { title: "Subscriptions" };

export default function Page() {
  return <SubscriptionsBoard />;
}
