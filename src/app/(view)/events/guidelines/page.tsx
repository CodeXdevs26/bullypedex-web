import type { Metadata } from "next";
import { PromotionGuidelines } from "@/components/events/promotion-guidelines";

export const metadata: Metadata = { title: "Event Promotion Guidelines" };

export default function GuidelinesPage() {
  return <PromotionGuidelines />;
}
