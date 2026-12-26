import type { Metadata } from "next";

import { PromotionForm } from "@/components/admin/events/promotion-form";

export const metadata: Metadata = { title: "Create Promotion Listing" };

export default function AdminEventsNewPage() {
  return <PromotionForm />;
}
