import type { Metadata } from "next";

import { PromotionsBoard } from "@/components/admin/events/promotions-board";

export const metadata: Metadata = { title: "Event Promotions" };

export default function AdminEventsPage() {
  return <PromotionsBoard mode="listings" />;
}
