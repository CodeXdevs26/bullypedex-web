import type { Metadata } from "next";
import { Suspense } from "react";
import { PromotionRequestRoute } from "@/components/events/promotion-request-form";

export const metadata: Metadata = { title: "Request Event Promotion" };

export default function RequestPromotionPage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh] pt-28" />}>
      <PromotionRequestRoute />
    </Suspense>
  );
}
