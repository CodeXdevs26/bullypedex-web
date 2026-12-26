import type { Metadata } from "next";

import { PromotionsBoard } from "@/components/admin/events/promotions-board";

export const metadata: Metadata = { title: "Promotion Review Queue" };

export default function AdminEventsQueuePage() {
  return <PromotionsBoard mode="queue" />;
}
