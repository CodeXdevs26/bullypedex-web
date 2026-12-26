import type { Metadata } from "next";
import { Suspense } from "react";
import { RouteFallback } from "@/components/events/event-detail-route";
import { PromotionStatusRoute } from "@/components/events/promotion-status";

export const metadata: Metadata = { title: "Promotion Request Status" };

export default function PromotionStatusPage() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <PromotionStatusRoute />
    </Suspense>
  );
}
